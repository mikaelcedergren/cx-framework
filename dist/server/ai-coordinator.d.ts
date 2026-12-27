import type { SqliteMigration, SyncSqliteDatabase } from "./sqlite.js";
import { type AiSettings, type AiStatus, type AiTask, type AiSubscription, type AiResult, type AiPauseReason } from "./ai-contract.js";
/** A separate coordinator store. Never apply this to a product store. */
export declare const AI_COORDINATOR_MIGRATIONS: readonly SqliteMigration[];
/** The product keeps the durable payload. The coordinator holds only a bounded set of live callers. */
export declare function createAiCoordinator(options: {
    database: SyncSqliteDatabase;
    subscription: AiSubscription;
    now?: () => number;
    /** Pause scheduled work earlier than direct requests. */
    backgroundReservePercent?: number;
    /** Deliver a content-free incident to a durable, deduplicating operations outbox synchronously. */
    onBlocked: (reason: AiPauseReason) => void;
}): {
    submit: (product: string, task: AiTask, signal: AbortSignal) => Promise<AiResult>;
    configure: (settings: AiSettings) => void;
    status: () => AiStatus;
    refresh: () => Promise<void>;
};
export type AiCoordinator = ReturnType<typeof createAiCoordinator>;
//# sourceMappingURL=ai-coordinator.d.ts.map