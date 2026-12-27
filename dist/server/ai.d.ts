import { type IncomingMessage, type ServerResponse } from "node:http";
import { type AiTask, type AiResult, type AiStatus, type AiSettings } from "./ai-contract.js";
import type { AiCoordinator } from "./ai-coordinator.js";
export type { AiFeature, AiTask, AiAvailability, AiPauseReason, AiResult, AiRoute, AiSettings, AiStatus, AiSubscription, AiUsage, } from "./ai-contract.js";
export { AI_COORDINATOR_MIGRATIONS, createAiCoordinator, type AiCoordinator, } from "./ai-coordinator.js";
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
/** Only an explicit operator route can return manual-api. No transport error selects billing. */
export declare function createAiWorkerClient(options: AiAccess): (task: AiTask, signal: AbortSignal) => Promise<AiResult>;
export declare function createAiControlClient(options: AiAccess): {
    status: () => Promise<AiStatus>;
    configure: (settings: AiSettings) => Promise<AiStatus>;
};
/** Bind only to a protected Unix socket. The host owns the socket directory and lifecycle. */
export declare function createAiSocketServer({ coordinator, workers, controlCredential, }: {
    coordinator: AiCoordinator;
    workers: readonly AiWorkerAccess[];
    controlCredential: string;
}): import("node:http").Server<typeof IncomingMessage, typeof ServerResponse>;
/** Resolve only the server-side role and scope supplied by the process owner.
 * Read on demand so restarting the local service or rotating a grant needs no worker restart.
 */
export declare function readAiAccess(role: string, scope: string, root?: string): AiAccess;
export declare function createLocalAiWorker(product: string, scope: string, root?: string): AiWorker;
//# sourceMappingURL=ai.d.ts.map