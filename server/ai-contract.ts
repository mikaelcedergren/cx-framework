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

export type AiPauseReason =
  | "authentication"
  | "allowance"
  | "unavailable"
  | "model"
  | "paused"
  | "capacity";

export interface AiUsage {
  readonly inputTokens: number;
  readonly outputTokens: number;
}

export type AiResult =
  | {
      readonly state: "complete";
      readonly model: string;
      readonly usage: AiUsage;
      readonly content: string;
      readonly output: AiTask["output"];
    }
  | { readonly state: "deferred"; readonly reason: AiPauseReason }
  | { readonly state: "rejected" | "uncertain" }
  | { readonly state: "manual-api" };

export type AiRoute = "subscription" | "api";
export interface AiFeature {
  readonly product: string;
  readonly feature: string;
}

export interface AiSettings {
  readonly paused: boolean;
  readonly defaultRoute: AiRoute;
  readonly overrides: readonly (AiFeature & { readonly route: AiRoute })[];
}

export interface AiStatus {
  readonly settings: AiSettings;
  readonly blocked: AiPauseReason | null;
  readonly model: string | null;
  readonly remainingPercent: number | null;
  readonly checkedAt: number | null;
  readonly running: AiFeature | null;
  readonly waiting: readonly AiFeature[];
  readonly totals: readonly (AiFeature &
    AiUsage & { readonly completed: number; readonly uncertain: number })[];
}

export type AiAvailability =
  | {
      readonly ready: true;
      readonly model: string;
      readonly remainingPercent: number;
    }
  | {
      readonly ready: false;
      readonly reason: "authentication" | "allowance" | "model" | "unavailable";
    };

export interface AiSubscription {
  probe(signal: AbortSignal): Promise<AiAvailability>;
  /** Must call admit on the checked session immediately before submitting its single turn. */
  generate(
    task: AiTask,
    signal: AbortSignal,
    admit: (availability: AiAvailability) => boolean,
  ): Promise<Extract<AiResult, { state: "complete" }>>;
}

export const AI_MAX_REQUEST_BYTES = 24 * 1024 * 1024;
export const AI_MAX_RESULT_BYTES = 6 * 1024 * 1024;
export function isAiObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
export function aiName(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9][a-z0-9.-]{0,62}$/.test(value);
}
function bounded(value: unknown, limit: number): value is string {
  return typeof value === "string" && Buffer.byteLength(value) <= limit;
}
export function isAiTask(value: unknown): value is AiTask {
  if (
    !isAiObject(value) ||
    !Object.keys(value).every((key) =>
      [
        "feature",
        "effect",
        "priority",
        "output",
        "instructions",
        "input",
        "images",
        "schema",
      ].includes(key),
    )
  )
    return false;
  const {
    feature,
    effect,
    priority,
    output,
    instructions,
    input,
    schema,
    images,
  } = value;
  return (
    aiName(feature) &&
    typeof effect === "string" &&
    /^[a-f0-9]{64}$/.test(effect) &&
    (priority === "interactive" || priority === "background") &&
    (output === "text" || output === "image") &&
    bounded(instructions, 256 * 1024) &&
    bounded(input, 1024 * 1024) &&
    input.trim().length > 0 &&
    (schema === undefined ||
      (output === "text" &&
        isAiObject(schema) &&
        schema["type"] === "object" &&
        Buffer.byteLength(JSON.stringify(schema)) <= 128 * 1024)) &&
    (images === undefined ||
      (Array.isArray(images) &&
        images.length <= 64 &&
        images.every(
          (image) =>
            bounded(image, AI_MAX_REQUEST_BYTES) &&
            /^data:image\/(?:jpeg|png);base64,[a-zA-Z0-9+/]+={0,2}$/.test(
              image,
            ),
        ))) &&
    Buffer.byteLength(JSON.stringify(value)) <= AI_MAX_REQUEST_BYTES
  );
}

export function isAiSettings(value: unknown): value is AiSettings {
  if (
    !isAiObject(value) ||
    typeof value["paused"] !== "boolean" ||
    (value["defaultRoute"] !== "subscription" &&
      value["defaultRoute"] !== "api") ||
    !Array.isArray(value["overrides"]) ||
    value["overrides"].length > 256 ||
    Object.keys(value).length !== 3
  )
    return false;
  const seen = new Set<string>();
  for (const item of value["overrides"]) {
    if (
      !isAiObject(item) ||
      Object.keys(item).length !== 3 ||
      !aiName(item["product"]) ||
      !aiName(item["feature"]) ||
      (item["route"] !== "subscription" && item["route"] !== "api")
    )
      return false;
    const id = item["product"] + "/" + item["feature"];
    if (seen.has(id)) return false;
    seen.add(id);
  }
  return true;
}

export function isAiResult(value: unknown): value is AiResult {
  if (!isAiObject(value)) return false;
  switch (value["state"]) {
    case "rejected":
    case "uncertain":
    case "manual-api":
      return Object.keys(value).length === 1;
    case "deferred":
      return (
        typeof value["reason"] === "string" &&
        [
          "authentication",
          "allowance",
          "unavailable",
          "model",
          "paused",
          "capacity",
        ].includes(value["reason"])
      );
    case "complete": {
      const { usage, content, model, output } = value;
      return (
        aiName(model) &&
        bounded(content, AI_MAX_RESULT_BYTES) &&
        !!content.trim() &&
        (output === "text" ||
          (output === "image" &&
            /^\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(content))) &&
        isAiObject(usage) &&
        [usage["inputTokens"], usage["outputTokens"]].every(
          (n) => Number.isSafeInteger(n) && Number(n) >= 0,
        ) &&
        Buffer.byteLength(JSON.stringify(value)) <= AI_MAX_RESULT_BYTES
      );
    }
    default:
      return false;
  }
}
