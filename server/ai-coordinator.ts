import type { SqliteMigration, SyncSqliteDatabase } from "./sqlite.js";
import {
  aiName,
  isAiSettings,
  isAiResult,
  isAiTask,
  type AiAvailability,
  type AiFeature,
  type AiSettings,
  type AiStatus,
  type AiTask,
  type AiSubscription,
  type AiResult,
  type AiPauseReason,
} from "./ai-contract.js";

/** A separate coordinator store. Never apply this to a product store. */
export const AI_COORDINATOR_MIGRATIONS: readonly SqliteMigration[] = [
  {
    name: "subscription_policy_and_dispatch_receipts",
    version: 1,
    statements: [
      "CREATE TABLE ai_policy (id INTEGER PRIMARY KEY CHECK(id=1), settings TEXT NOT NULL, blocked TEXT) STRICT",
      `INSERT INTO ai_policy VALUES(1,'{"paused":false,"defaultRoute":"subscription","overrides":[]}',NULL)`,
      "CREATE TABLE ai_receipts (product TEXT NOT NULL, feature TEXT NOT NULL, effect TEXT NOT NULL, started INTEGER NOT NULL, model TEXT NOT NULL, completed INTEGER, input_tokens INTEGER, output_tokens INTEGER, PRIMARY KEY(product, feature, effect)) STRICT",
      "CREATE INDEX ai_receipts_age ON ai_receipts(started)",
    ],
  },
];

type Work = {
  product: string;
  task: AiTask;
  signal: AbortSignal;
  resolve: (result: AiResult) => void;
  detach: () => void;
};
const unavailable: AiResult = { state: "deferred", reason: "unavailable" };
const uncertain: AiResult = { state: "uncertain" };
const pending = (reason: AiPauseReason): AiResult => ({
  state: "deferred",
  reason,
});
const view = ({ product, task }: Work): AiFeature => ({
  product,
  feature: task.feature,
});

/** The product keeps the durable payload. The coordinator holds only a bounded set of live callers. */
export function createAiCoordinator(options: {
  database: SyncSqliteDatabase;
  subscription: AiSubscription;
  now?: () => number;
  /** Pause scheduled work earlier than direct requests. */
  backgroundReservePercent?: number;
  /** Deliver a content-free incident to a durable, deduplicating operations outbox synchronously. */
  onBlocked: (reason: AiPauseReason) => void;
}) {
  const { database, subscription, onBlocked, now = Date.now } = options;
  const backgroundFloor = options.backgroundReservePercent ?? 15;
  if (
    !Number.isInteger(backgroundFloor) ||
    backgroundFloor < 1 ||
    backgroundFloor >= 100
  )
    throw Error("Invalid AI reserve.");
  let active: Work | undefined;
  let streak = 0;
  let runningReceipt: readonly string[] | undefined;
  let checkedAt: number | null = null;
  let last: AiAvailability | undefined;
  let probing: Promise<void> | undefined;
  const waiting: Work[] = [];
  function policy() {
    const row = database.get(
      "SELECT settings,blocked FROM ai_policy WHERE id=1",
    );
    if (!row || typeof row["settings"] !== "string")
      throw Error("Missing AI policy.");
    const settings: unknown = JSON.parse(row["settings"]);
    if (!isAiSettings(settings)) throw Error("Invalid AI policy.");
    return { settings, blocked: row["blocked"] as AiStatus["blocked"] };
  }
  function observe(state: AiAvailability) {
    last = state;
    checkedAt = now();
    const previous = policy().blocked;
    const reason = state.ready ? null : state.reason;
    if (reason === previous) return;
    if (reason) onBlocked(reason);
    database.run("UPDATE ai_policy SET blocked=? WHERE id=1", [reason]);
  }
  function configure(settings: AiSettings) {
    if (!isAiSettings(settings)) throw Error("Invalid AI settings.");
    database.run("UPDATE ai_policy SET settings=? WHERE id=1", [
      JSON.stringify(settings),
    ]);
  }
  function status(): AiStatus {
    const totals = database.all<{
      product: string;
      feature: string;
      completed: number;
      uncertain: number;
      inputTokens: number;
      outputTokens: number;
    }>(
      "SELECT product,feature, count(completed) completed, sum(CASE WHEN completed IS NULL AND NOT (product=? AND feature=? AND effect=?) THEN 1 ELSE 0 END) uncertain, coalesce(sum(input_tokens),0) inputTokens, coalesce(sum(output_tokens),0) outputTokens FROM ai_receipts WHERE started>=? GROUP BY product,feature ORDER BY product,feature",
      [...(runningReceipt ?? ["", "", ""]), now() - 86400000],
    );
    return {
      ...policy(),
      model: last?.ready ? last.model : null,
      remainingPercent: last?.ready ? last.remainingPercent : null,
      checkedAt,
      running: active ? view(active) : null,
      waiting: waiting.map(view),
      totals,
    };
  }
  /** An independent timer or a new caller may probe. A clock alone never reopens an incident. */
  async function refresh() {
    if (probing) return probing;
    if (active || policy().settings.paused) return;
    probing = (async () => {
      try {
        observe(await subscription.probe(AbortSignal.timeout(30000)));
      } catch {
        observe({ ready: false, reason: "unavailable" });
      }
    })().finally(() => {
      probing = undefined;
      pump();
    });
    return probing;
  }
  function decision(work: Work): AiResult | undefined {
    const { product, task, signal } = work;
    const { settings, blocked } = policy();
    if (signal.aborted) return unavailable;
    if (settings.paused) return pending("paused");
    if (
      database.get(
        "SELECT 1 FROM ai_receipts WHERE product=? AND feature=? AND effect=?",
        [product, task.feature, task.effect],
      )
    )
      return uncertain;
    const selected =
      settings.overrides.find(
        (s) => s.product === product && s.feature === task.feature,
      )?.route ?? settings.defaultRoute;
    if (selected === "api") return { state: "manual-api" };
    if (blocked) return pending(blocked);
    return undefined;
  }
  async function run(work: Work): Promise<AiResult> {
    let admitted = false;
    let refused: AiResult | undefined;
    let model: string | undefined;
    const { product, task, signal } = work;
    const identity = [product, task.feature, task.effect];
    try {
      const before = decision(work);
      if (before) return before;
      const result = await subscription.generate(task, signal, (state) => {
        if (admitted || refused) return false;
        observe(state);
        refused = decision(work);
        if (refused || !state.ready) return false;
        if (
          task.priority === "background" &&
          state.remainingPercent <= backgroundFloor
        ) {
          refused = pending("allowance");
          return false;
        }
        const timestamp = now();
        // Hard circuit breaker for a runaway producer even when account telemetry lags.
        if (
          database.get(
            "SELECT 1 FROM ai_receipts WHERE started>=? LIMIT 1 OFFSET 59",
            [timestamp - 3600000],
          )
        ) {
          refused = pending("capacity");
          return false;
        }
        // Product jobs must expire before this 30-day replay window.
        database.run(
          "DELETE FROM ai_receipts WHERE started<? AND completed IS NOT NULL",
          [timestamp - 30 * 86400000],
        );
        if (database.get("SELECT 1 FROM ai_receipts LIMIT 1 OFFSET 49999")) {
          refused = pending("capacity");
          return false;
        }
        model = state.model;
        const change = database.run(
          "INSERT OR IGNORE INTO ai_receipts(product,feature,effect,started,model) VALUES(?,?,?,?,?)",
          [...identity, timestamp, model],
        );
        admitted = change.changes === 1;
        if (!admitted) refused = uncertain;
        else runningReceipt = identity;
        return admitted;
      });
      if (!admitted) return refused ?? unavailable;
      if (
        !isAiResult(result) ||
        result.state !== "complete" ||
        result.model !== model ||
        result.output !== task.output
      )
        return uncertain;
      database.run(
        "UPDATE ai_receipts SET completed=?,input_tokens=?,output_tokens=? WHERE product=? AND feature=? AND effect=? AND completed IS NULL",
        [
          now(),
          result.usage.inputTokens,
          result.usage.outputTokens,
          ...identity,
        ],
      );
      return result;
    } catch {
      if (admitted) return uncertain;
      if (!refused && !signal.aborted)
        observe({ ready: false, reason: "unavailable" });
      return refused ?? unavailable;
    } finally {
      runningReceipt = undefined;
    }
  }
  function pump() {
    if (active || probing || !waiting.length) return;
    const preferred = streak >= 3 ? "background" : "interactive";
    const index = waiting.findIndex((w) => w.task.priority === preferred);
    const next = waiting.splice(Math.max(0, index), 1)[0]!;
    next.detach();
    active = next;
    streak = next.task.priority === "background" ? 0 : streak + 1;
    void run(next)
      .then(next.resolve, () => next.resolve(uncertain))
      .finally(() => {
        active = undefined;
        pump();
      });
  }
  async function submit(
    product: string,
    task: AiTask,
    signal: AbortSignal,
  ): Promise<AiResult> {
    if (!aiName(product) || !isAiTask(task)) return { state: "rejected" };
    if (signal.aborted) return unavailable;
    if (
      waiting.length >= 12 ||
      waiting.filter((w) => w.product === product).length >= 4
    )
      return pending("capacity");
    if (
      policy().blocked &&
      (checkedAt === null || now() - checkedAt >= 60000)
    ) {
      if (probing) return pending("unavailable");
      await refresh();
    }
    if (
      waiting.length >= 12 ||
      waiting.filter((w) => w.product === product).length >= 4
    )
      return pending("capacity");
    if (signal.aborted) return unavailable;
    return new Promise((resolve) => {
      const cancel = () => {
        const index = waiting.indexOf(work);
        if (index !== -1) waiting.splice(index, 1);
        resolve(unavailable);
      };
      const work = {
        product,
        task,
        signal,
        resolve,
        detach: () => signal.removeEventListener("abort", cancel),
      };
      signal.addEventListener("abort", cancel, { once: true });
      waiting.push(work);
      pump();
    });
  }
  return { submit, configure, status, refresh };
}
export type AiCoordinator = ReturnType<typeof createAiCoordinator>;
