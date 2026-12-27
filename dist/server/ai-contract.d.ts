import type { JsonValue } from "./errors.js";
/** Only product workers can supply work. Keys and local paths never cross this boundary. */
export interface AiTask {
    readonly feature: string;
    /** Stable opaque identity for a single generation, including its step in a multi-step job. */
    readonly effect: string;
    readonly priority: "interactive" | "background";
    readonly output: "text" | "image";
    readonly instructions: string;
    readonly input: string;
    readonly schema?: Readonly<Record<string, JsonValue>>;
    readonly images?: readonly string[];
}
export type AiPauseReason = "authentication" | "allowance" | "unavailable" | "model" | "paused" | "capacity";
export interface AiUsage {
    readonly inputTokens: number;
    readonly outputTokens: number;
}
export type AiResult = {
    readonly state: "complete";
    readonly model: string;
    readonly usage: AiUsage;
    readonly content: string;
    readonly output: AiTask["output"];
} | {
    readonly state: "deferred";
    readonly reason: AiPauseReason;
} | {
    readonly state: "rejected" | "uncertain";
} | {
    readonly state: "manual-api";
};
export type AiRoute = "subscription" | "api";
export interface AiFeature {
    readonly product: string;
    readonly feature: string;
}
export interface AiSettings {
    readonly paused: boolean;
    readonly defaultRoute: AiRoute;
    readonly overrides: readonly (AiFeature & {
        readonly route: AiRoute;
    })[];
}
export interface AiStatus {
    readonly settings: AiSettings;
    readonly blocked: AiPauseReason | null;
    readonly model: string | null;
    readonly remainingPercent: number | null;
    readonly checkedAt: number | null;
    readonly running: AiFeature | null;
    readonly waiting: readonly AiFeature[];
    readonly totals: readonly (AiFeature & AiUsage & {
        readonly completed: number;
        readonly uncertain: number;
    })[];
}
export type AiAvailability = {
    readonly ready: true;
    readonly model: string;
    readonly remainingPercent: number;
} | {
    readonly ready: false;
    readonly reason: "authentication" | "allowance" | "model" | "unavailable";
};
export interface AiSubscription {
    probe(signal: AbortSignal): Promise<AiAvailability>;
    /** Must call admit on the checked session immediately before submitting its single turn. */
    generate(task: AiTask, signal: AbortSignal, admit: (availability: AiAvailability) => boolean): Promise<Extract<AiResult, {
        state: "complete";
    }>>;
}
export declare const AI_MAX_REQUEST_BYTES: number;
export declare const AI_MAX_RESULT_BYTES: number;
export declare function isAiObject(value: unknown): value is Record<string, unknown>;
export declare function aiName(value: unknown): value is string;
export declare function isAiTask(value: unknown): value is AiTask;
export declare function isAiSettings(value: unknown): value is AiSettings;
export declare function isAiResult(value: unknown): value is AiResult;
//# sourceMappingURL=ai-contract.d.ts.map