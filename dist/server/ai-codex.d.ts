import { type AiSubscription } from "./ai-contract.js";
export interface CodexOptions {
    readonly executable: string;
    /** A dedicated private service home, separate from interactive developer sessions. */
    readonly home: string;
    /** Percentage of each applicable usage window reserved for the owner. */
    readonly reservePercent: number;
    /** Host validates the exact generated file, converts to JPEG and removes its temporary output. */
    readonly readImage: (threadId: string, savedPath: string, signal: AbortSignal) => Promise<string>;
}
export declare function createCodexSubscription(options: CodexOptions): AiSubscription;
//# sourceMappingURL=ai-codex.d.ts.map