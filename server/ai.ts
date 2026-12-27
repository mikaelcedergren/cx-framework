import { timingSafeEqual } from "node:crypto";
import {
  createServer,
  request,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import {
  constants,
  closeSync,
  fstatSync,
  openSync,
  readFileSync,
  realpathSync,
  statSync,
} from "node:fs";
import { homedir } from "node:os";
import { join, isAbsolute } from "node:path";
import {
  AI_MAX_REQUEST_BYTES,
  AI_MAX_RESULT_BYTES,
  aiName,
  isAiObject,
  isAiResult,
  isAiSettings,
  isAiTask,
  type AiTask,
  type AiResult,
  type AiStatus,
  type AiSettings,
} from "./ai-contract.js";
import type { AiCoordinator } from "./ai-coordinator.js";

export type {
  AiFeature,
  AiTask,
  AiAvailability,
  AiPauseReason,
  AiResult,
  AiRoute,
  AiSettings,
  AiStatus,
  AiSubscription,
  AiUsage,
} from "./ai-contract.js";
export {
  AI_COORDINATOR_MIGRATIONS,
  createAiCoordinator,
  type AiCoordinator,
} from "./ai-coordinator.js";
export { createCodexSubscription, type CodexOptions } from "./ai-codex.js";

export type AiWorker = (task: AiTask, signal: AbortSignal) => Promise<AiResult>;
interface AiAccess {
  readonly socketPath: string;
  readonly credential: string;
}
export interface AiWorkerAccess {
  readonly credential: string;
  readonly product: string;
  readonly features: readonly string[];
}

function validateAccess(access: AiAccess) {
  if (
    !isAbsolute(access.socketPath) ||
    Buffer.byteLength(access.socketPath) > 100 ||
    access.socketPath.includes("\0") ||
    !validKey(access.credential)
  )
    throw Error("Invalid local AI access.");
}
function validKey(key: string) {
  return /^[a-f0-9]{64}$/.test(key);
}
async function readJson(
  message: IncomingMessage,
  max: number,
): Promise<unknown> {
  const length = Number(message.headers["content-length"]);
  if (
    message.headers["content-type"] !== "application/json" ||
    !Number.isSafeInteger(length) ||
    length < 2 ||
    length > max
  )
    throw Error("Invalid AI message.");
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const part of message) {
    size += part.length;
    if (size > length) throw Error("Invalid AI message.");
    chunks.push(part);
  }
  if (size !== length) throw Error("Incomplete AI message.");
  return JSON.parse(
    new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)),
  );
}
class NotConnected extends Error {}
async function exchange(
  access: AiAccess,
  path: string,
  body: unknown,
  signal: AbortSignal,
): Promise<unknown> {
  validateAccess(access);
  const bytes = Buffer.from(JSON.stringify(body));
  if (bytes.length > AI_MAX_REQUEST_BYTES) throw Error("Oversized AI request.");
  return new Promise((resolve, reject) => {
    let connected = false;
    const outgoing = request(
      {
        socketPath: access.socketPath,
        path,
        agent: false,
        method: "POST",
        signal: AbortSignal.any([signal, AbortSignal.timeout(600000)]),
        headers: {
          authorization: "Bearer " + access.credential,
          "content-type": "application/json",
          "content-length": bytes.length,
        },
      },
      (response) => {
        if (response.statusCode !== 200) {
          response.destroy();
          reject(Error("Local AI request rejected."));
          return;
        }
        void readJson(response, AI_MAX_RESULT_BYTES).then(resolve, reject);
      },
    );
    outgoing.on("socket", (socket) =>
      socket.once("connect", () => {
        connected = true;
      }),
    );
    outgoing.once("error", () =>
      reject(connected ? Error("AI connection lost.") : new NotConnected()),
    );
    outgoing.end(bytes);
  });
}

/** Only an explicit operator route can return manual-api. No transport error selects billing. */
export function createAiWorkerClient(options: AiAccess) {
  validateAccess(options);
  const access = { ...options };
  return async (task: AiTask, signal: AbortSignal): Promise<AiResult> => {
    if (!isAiTask(task)) return { state: "rejected" };
    try {
      const reply = await exchange(access, "/v1/generate", task, signal);
      if (
        isAiResult(reply) &&
        (reply.state !== "complete" || reply.output === task.output)
      )
        return reply;
    } catch (error) {
      if (error instanceof NotConnected)
        return { state: "deferred", reason: "unavailable" };
    }
    return { state: "uncertain" };
  };
}

export function createAiControlClient(options: AiAccess) {
  validateAccess(options);
  const access = { ...options };
  async function control(path: string, body: unknown) {
    const value = await exchange(access, path, body, AbortSignal.timeout(5000));
    if (
      !isAiObject(value) ||
      !isAiSettings(value["settings"]) ||
      !Array.isArray(value["totals"]) ||
      !Array.isArray(value["waiting"])
    )
      throw Error("Invalid AI status.");
    return value as unknown as AiStatus;
  }
  return {
    status: () => control("/v1/status", {}),
    configure: (settings: AiSettings) => control("/v1/configure", settings),
  };
}

/** Bind only to a protected Unix socket. The host owns the socket directory and lifecycle. */
export function createAiSocketServer({
  coordinator,
  workers,
  controlCredential,
}: {
  coordinator: AiCoordinator;
  workers: readonly AiWorkerAccess[];
  controlCredential: string;
}) {
  const registry = workers.map((w) => ({
    ...w,
    features: new Set(w.features),
  }));
  const keys = [controlCredential, ...registry.map((w) => w.credential)];
  if (
    !keys.every(validKey) ||
    new Set(keys).size !== keys.length ||
    !registry.length ||
    registry.some(
      (w) =>
        !aiName(w.product) ||
        !w.features.size ||
        ![...w.features].every(aiName),
    )
  )
    throw Error("Invalid AI access registry.");
  const server = createServer(
    { requestTimeout: 30000, headersTimeout: 10000, keepAliveTimeout: 1000 },
    (req, res) => {
      void handle(req, res).catch(() => {
        if (!res.headersSent) res.writeHead(400);
        res.end();
      });
    },
  );
  server.maxConnections = 24;
  server.maxRequestsPerSocket = 1;
  async function handle(req: IncomingMessage, res: ServerResponse) {
    const key = req.headers.authorization?.match(
      /^Bearer ([0-9a-f]{64})$/,
    )?.[1];
    if (
      !key ||
      req.method !== "POST" ||
      req.socket.remoteAddress !== undefined
    ) {
      res.writeHead(403);
      res.end();
      return;
    }
    const matches = (credential: string) =>
      timingSafeEqual(Buffer.from(key), Buffer.from(credential));
    const worker = registry.find((w) => matches(w.credential));
    function send(value: AiStatus | AiResult) {
      const bytes = Buffer.from(JSON.stringify(value));
      if (bytes.length > AI_MAX_RESULT_BYTES)
        throw Error("Oversized AI response.");
      res.writeHead(200, {
        "content-type": "application/json",
        "content-length": bytes.length,
        "cache-control": "no-store",
        connection: "close",
      });
      res.end(bytes);
    }
    if (worker && req.url === "/v1/generate") {
      const controller = new AbortController();
      res.once("close", () => controller.abort());
      const task = await readJson(req, AI_MAX_REQUEST_BYTES);
      if (!isAiTask(task) || !worker.features.has(task.feature))
        return send({ state: "rejected" });
      return send(
        await coordinator.submit(worker.product, task, controller.signal),
      );
    }
    if (
      matches(controlCredential) &&
      (req.url === "/v1/status" || req.url === "/v1/configure")
    ) {
      const body = await readJson(req, 65536);
      if (req.url === "/v1/configure") {
        if (
          !isAiSettings(body) ||
          body.overrides.some(
            (o) =>
              !registry.some(
                (w) => w.product === o.product && w.features.has(o.feature),
              ),
          )
        )
          throw Error("Invalid AI settings.");
        coordinator.configure(body);
      }
      return send(coordinator.status());
    }
    res.writeHead(403);
    res.end();
  }
  return server;
}

/** Resolve only the server-side role and scope supplied by the process owner.
 * Read on demand so restarting the local service or rotating a grant needs no worker restart.
 */
export function readAiAccess(
  role: string,
  scope: string,
  root = join(homedir(), ".cx-ai"),
): AiAccess {
  if (
    !aiName(role) ||
    !["development", "production"].includes(scope) ||
    !isAbsolute(root)
  )
    throw Error("Invalid AI grant.");
  const dir = join(root, "access", scope);
  for (const folder of [root, join(root, "access"), dir]) {
    const info = statSync(folder);
    if (
      !info.isDirectory() ||
      realpathSync(folder) !== folder ||
      info.uid !== process.getuid?.() ||
      (info.mode & 0o077) !== 0
    )
      throw Error("Unsafe AI access directory.");
  }
  const fd = openSync(
    join(dir, role + ".key"),
    constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK,
  );
  try {
    const info = fstatSync(fd);
    if (
      !info.isFile() ||
      info.uid !== process.getuid?.() ||
      info.nlink !== 1 ||
      (info.mode & 0o077) !== 0 ||
      info.size !== 64
    )
      throw Error("Unsafe AI grant.");
    const access = {
      socketPath: join(root, "ai.sock"),
      credential: readFileSync(fd, "utf8"),
    };
    validateAccess(access);
    return access;
  } finally {
    closeSync(fd);
  }
}

export function createLocalAiWorker(
  product: string,
  scope: string,
  root?: string,
): AiWorker {
  if (!aiName(product) || product === "control")
    throw Error("Invalid AI worker identity.");
  return async (task, signal) => {
    if (scope !== "development" && scope !== "production")
      return { state: "rejected" };
    let access: AiAccess;
    try {
      access = readAiAccess(product, scope, root);
    } catch {
      return { state: "deferred", reason: "unavailable" };
    }
    return createAiWorkerClient(access)(task, signal);
  };
}
