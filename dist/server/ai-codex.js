import { spawn } from "node:child_process";
import { existsSync, readdirSync, lstatSync, realpathSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { aiName, isAiObject, } from "./ai-contract.js";
function object(value) {
    if (!isAiObject(value))
        throw Error("Invalid Codex reply.");
    return value;
}
function privateDirectory(path) {
    const info = lstatSync(path);
    if (!isAbsolute(path) ||
        !info.isDirectory() ||
        realpathSync(path) !== path ||
        info.uid !== process.getuid?.() ||
        (info.mode & 0o077) !== 0)
        throw Error("A private service directory is required.");
}
function argumentsFor(image) {
    const disabled = [
        "apps",
        "plugins",
        "hooks",
        "memories",
        "shell_tool",
        "shell_snapshot",
        "multi_agent",
        "multi_agent_v2",
        "view_image",
        "computer_use",
        "unified_exec",
        "remote_plugin",
        // The built-in image generator is exposed through Code Mode. No shell, MCP or local tools.
        ...(image ? [] : ["code_mode_host"]),
    ];
    return [
        "app-server",
        "--stdio",
        "--forced-login-method",
        "chatgpt",
        ...disabled.flatMap((key) => ["--disable", key]),
        image ? "--enable" : "--disable",
        "image_generation",
        ...[
            'cli_auth_credentials_store="file"',
            'history.persistence="none"',
            'model_provider="openai"',
            "project_doc_max_bytes=0",
            'web_search="disabled"',
            'approval_policy="never"',
            'sandbox_mode="read-only"',
            'model_reasoning_effort="high"',
        ].flatMap((entry) => ["-c", entry]),
    ];
}
const error = () => Error("Codex session did not complete.");
/** One isolated stdio process per attempt. Use a persistent private login and an ephemeral thread. */
async function session(options, task, signal, run) {
    const { home, executable } = options;
    const codex = join(home, ".codex");
    const cwd = join(home, "work");
    for (const path of [home, codex, cwd])
        privateDirectory(path);
    // A developer's private account configuration, plugins or project instructions must never be inherited.
    for (const name of [
        "config.toml",
        "AGENTS.md",
        "AGENTS.override.md",
        "hooks.json",
        "rules",
    ]) {
        if (existsSync(join(codex, name)))
            throw Error("Unexpected service profile customization.");
    }
    const skills = join(codex, "skills");
    if (existsSync(skills) &&
        (lstatSync(skills).isSymbolicLink() ||
            readdirSync(skills).some((entry) => entry !== ".system")))
        throw Error("Unexpected service skills.");
    if (readdirSync(cwd).length)
        throw Error("The AI work directory must be empty.");
    signal.throwIfAborted();
    const child = spawn(executable, argumentsFor(task?.output === "image"), {
        cwd,
        env: {
            HOME: home,
            CODEX_HOME: codex,
            PATH: "/usr/bin:/bin",
            LANG: "en_US.UTF-8",
        },
        stdio: ["pipe", "pipe", "ignore"],
        shell: false,
    });
    const closed = new Promise((resolve) => child.once("close", () => resolve()));
    const rpc = channel((message) => {
        child.stdin.write(JSON.stringify(message) + "\n");
    });
    child.once("error", rpc.fail);
    child.once("close", rpc.fail);
    child.stdin.once("error", rpc.fail);
    child.stdout.once("error", rpc.fail);
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", rpc.read);
    signal.addEventListener("abort", rpc.fail, { once: true });
    try {
        await rpc.call("initialize", {
            ...(task?.output === "image"
                ? { capabilities: { experimentalApi: true } }
                : {}),
            clientInfo: { name: "cx_ai", version: "1.0.0" },
        });
        rpc.notify("initialized", {});
        return await run(rpc);
    }
    finally {
        signal.removeEventListener("abort", rpc.fail);
        child.stdin.end();
        if (child.exitCode === null)
            child.kill("SIGTERM");
        const force = setTimeout(() => child.kill("SIGKILL"), 2000);
        await closed;
        clearTimeout(force);
    }
}
// Only one request may be outstanding. Buffer completion events that race the turn/start response.
function channel(write) {
    let sequence = 0;
    let pending;
    let ended = false;
    let buffer = "";
    let bytes = 0;
    let listener;
    function fail() {
        ended = true;
        pending?.reject(error());
        pending = undefined;
    }
    function read(chunk) {
        if (ended)
            return;
        bytes += Buffer.byteLength(chunk);
        if (bytes > 32 * 1024 * 1024)
            return fail();
        buffer += chunk;
        try {
            for (let end = buffer.indexOf("\n"); end >= 0; end = buffer.indexOf("\n")) {
                const line = buffer.slice(0, end);
                buffer = buffer.slice(end + 1);
                if (!line.trim())
                    continue;
                const message = object(JSON.parse(line));
                if ("id" in message) {
                    // Never approve a server-initiated tool request.
                    if ("method" in message ||
                        message["id"] !== sequence ||
                        !pending ||
                        "error" in message)
                        return fail();
                    const result = object(message["result"]);
                    pending.resolve(result);
                    pending = undefined;
                }
                else if (listener && typeof message["method"] === "string") {
                    listener(message["method"], object(message["params"] ?? {}));
                }
            }
        }
        catch {
            fail();
        }
    }
    function call(method, params) {
        if (ended || pending)
            throw error();
        return new Promise((resolve, reject) => {
            pending = { resolve, reject };
            write({ id: ++sequence, method, params });
        });
    }
    return {
        read,
        fail,
        call,
        notify: (method, params) => write({ method, params }),
        turn: async (params, accept) => {
            let done;
            listener = (method, event) => {
                accept(method, event);
                if (method === "turn/completed") {
                    done = object(event["turn"]);
                    if (pending && sequence === -1) {
                        pending.resolve(done);
                        pending = undefined;
                    }
                }
            };
            const started = object((await call("turn/start", params))["turn"]);
            if (ended)
                throw error();
            const completed = done ??
                (await new Promise((resolve, reject) => {
                    sequence = -1;
                    pending = { resolve, reject };
                }));
            if (ended ||
                !started["id"] ||
                started["id"] !== completed["id"] ||
                completed["status"] !== "completed" ||
                completed["error"])
                throw error();
        },
    };
}
async function availability(rpc, reserve) {
    const { account } = await rpc.call("account/read", { refreshToken: false });
    if (!isAiObject(account) || account["type"] !== "chatgpt")
        return { ready: false, reason: "authentication" };
    const limits = await rpc.call("account/rateLimits/read", {
        excludeResetCreditDetails: true,
        supportsLunaReserve: false,
    });
    if (limits["ordinaryUsageAllowed"] !== true)
        return {
            ready: false,
            reason: limits["ordinaryUsageAllowed"] === false ? "allowance" : "unavailable",
        };
    const general = object(limits["rateLimits"]);
    if (general["rateLimitReachedType"] || general["spendControlReached"])
        return { ready: false, reason: "allowance" };
    const windows = [general["primary"], general["secondary"]].filter((w) => w != null);
    if (!windows.length)
        return { ready: false, reason: "unavailable" };
    let remainingPercent = 100;
    for (const window of windows) {
        const used = object(window)["usedPercent"];
        if (typeof used !== "number" ||
            !Number.isFinite(used) ||
            used < 0 ||
            used > 100)
            return { ready: false, reason: "unavailable" };
        remainingPercent = Math.min(remainingPercent, 100 - used);
    }
    if (remainingPercent <= reserve)
        return { ready: false, reason: "allowance" };
    const list = await rpc.call("model/list", {
        limit: 100,
        includeHidden: false,
    });
    if (!Array.isArray(list["data"]) || list["nextCursor"])
        return { ready: false, reason: "unavailable" };
    const candidates = [];
    for (const item of list["data"]) {
        const row = object(item);
        const name = row["model"];
        const efforts = row["supportedReasoningEfforts"];
        if (!row["hidden"] &&
            aiName(name) &&
            /^gpt-\d+(?:\.\d+)?-astra$/.test(name) &&
            Array.isArray(efforts) &&
            efforts.some((x) => x?.reasoningEffort === "high"))
            candidates.push(name);
    }
    const model = candidates.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))[0];
    return model
        ? { ready: true, model, remainingPercent }
        : { ready: false, reason: "model" };
}
export function createCodexSubscription(options) {
    if (!isAbsolute(options.executable) ||
        !isAbsolute(options.home) ||
        !Number.isInteger(options.reservePercent) ||
        options.reservePercent < 1 ||
        options.reservePercent >= 100)
        throw Error("Invalid Codex service configuration.");
    return {
        probe: (signal) => session(options, undefined, signal, (rpc) => availability(rpc, options.reservePercent)),
        generate: (task, signal, admit) => {
            const deadline = AbortSignal.any([signal, AbortSignal.timeout(300000)]);
            return session(options, task, deadline, async (rpc) => {
                const state = await availability(rpc, options.reservePercent);
                if (!state.ready) {
                    admit(state);
                    throw error();
                }
                const { model } = state;
                const started = await rpc.call("thread/start", {
                    ephemeral: true,
                    model,
                    modelProvider: "openai",
                    approvalPolicy: "never",
                    sandbox: "read-only",
                    developerInstructions: task.output === "image"
                        ? "Use the built-in image generation tool exactly once. Do not use any other tool. " +
                            task.instructions
                        : task.instructions,
                    config: { model_reasoning_effort: "high" },
                });
                const thread = object(started["thread"]);
                const threadId = thread["id"];
                const sandbox = object(started["sandbox"]);
                if (typeof threadId !== "string" ||
                    !/^[a-f0-9-]{36}$/.test(threadId) ||
                    thread["ephemeral"] !== true ||
                    started["model"] !== model ||
                    started["modelProvider"] !== "openai" ||
                    started["reasoningEffort"] !== "high" ||
                    sandbox["type"] !== "readOnly" ||
                    sandbox["networkAccess"] !== false ||
                    started["approvalPolicy"] !== "never")
                    throw error();
                const input = [
                    { type: "text", text: task.input },
                    ...(task.images ?? []).map((url) => ({
                        type: "image",
                        url,
                        detail: "high",
                    })),
                ];
                let text = "";
                let image;
                let usage;
                deadline.throwIfAborted();
                if (!admit(state))
                    throw error();
                await rpc.turn({ threadId, input, model, effort: "high", outputSchema: task.schema }, (method, event) => {
                    if (event["threadId"] !== undefined &&
                        event["threadId"] !== threadId)
                        throw error();
                    if (method === "model/rerouted")
                        throw error();
                    if (method === "thread/tokenUsage/updated") {
                        const total = object(object(event["tokenUsage"])["total"]);
                        const inputTokens = total["inputTokens"], outputTokens = total["outputTokens"];
                        if (typeof inputTokens !== "number" ||
                            typeof outputTokens !== "number")
                            throw error();
                        usage = { inputTokens, outputTokens };
                    }
                    if (method !== "item/started" && method !== "item/completed")
                        return;
                    const item = object(event["item"]);
                    switch (item["type"]) {
                        case "userMessage":
                        case "reasoning":
                        case "plan":
                            break;
                        case "agentMessage":
                            if (method === "item/completed" &&
                                (item["phase"] === "final_answer" || item["phase"] == null) &&
                                typeof item["text"] === "string")
                                text = item["text"];
                            break;
                        case "imageGeneration":
                            if (task.output !== "image" || image)
                                throw error();
                            if (method === "item/completed") {
                                if (item["status"] !== "completed" ||
                                    item["failure"] ||
                                    typeof item["savedPath"] !== "string")
                                    throw error();
                                image = item["savedPath"];
                            }
                            break;
                        default:
                            throw error();
                    }
                });
                if (!usage || (task.output === "image" && !image))
                    throw error();
                const content = image
                    ? await options.readImage(threadId, image, deadline)
                    : text;
                if (task.schema)
                    object(JSON.parse(content));
                return {
                    state: "complete",
                    model,
                    usage,
                    output: task.output,
                    content,
                };
            });
        },
    };
}
