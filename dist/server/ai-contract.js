export const AI_MAX_REQUEST_BYTES = 24 * 1024 * 1024;
export const AI_MAX_RESULT_BYTES = 6 * 1024 * 1024;
export function isAiObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
}
export function aiName(value) {
    return typeof value === "string" && /^[a-z0-9][a-z0-9.-]{0,62}$/.test(value);
}
function bounded(value, limit) {
    return typeof value === "string" && Buffer.byteLength(value) <= limit;
}
export function isAiTask(value) {
    if (!isAiObject(value) ||
        !Object.keys(value).every((key) => [
            "feature",
            "effect",
            "priority",
            "output",
            "instructions",
            "input",
            "images",
            "schema",
        ].includes(key)))
        return false;
    const { feature, effect, priority, output, instructions, input, schema, images, } = value;
    return (aiName(feature) &&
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
                images.every((image) => bounded(image, AI_MAX_REQUEST_BYTES) &&
                    /^data:image\/(?:jpeg|png);base64,[a-zA-Z0-9+/]+={0,2}$/.test(image)))) &&
        Buffer.byteLength(JSON.stringify(value)) <= AI_MAX_REQUEST_BYTES);
}
export function isAiSettings(value) {
    if (!isAiObject(value) ||
        typeof value["paused"] !== "boolean" ||
        (value["defaultRoute"] !== "subscription" &&
            value["defaultRoute"] !== "api") ||
        !Array.isArray(value["overrides"]) ||
        value["overrides"].length > 256 ||
        Object.keys(value).length !== 3)
        return false;
    const seen = new Set();
    for (const item of value["overrides"]) {
        if (!isAiObject(item) ||
            Object.keys(item).length !== 3 ||
            !aiName(item["product"]) ||
            !aiName(item["feature"]) ||
            (item["route"] !== "subscription" && item["route"] !== "api"))
            return false;
        const id = item["product"] + "/" + item["feature"];
        if (seen.has(id))
            return false;
        seen.add(id);
    }
    return true;
}
export function isAiResult(value) {
    if (!isAiObject(value))
        return false;
    switch (value["state"]) {
        case "rejected":
        case "uncertain":
        case "manual-api":
            return Object.keys(value).length === 1;
        case "deferred":
            return (typeof value["reason"] === "string" &&
                [
                    "authentication",
                    "allowance",
                    "unavailable",
                    "model",
                    "paused",
                    "capacity",
                ].includes(value["reason"]));
        case "complete": {
            const { usage, content, model, output } = value;
            return (aiName(model) &&
                bounded(content, AI_MAX_RESULT_BYTES) &&
                !!content.trim() &&
                (output === "text" ||
                    (output === "image" &&
                        /^\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(content))) &&
                isAiObject(usage) &&
                [usage["inputTokens"], usage["outputTokens"]].every((n) => Number.isSafeInteger(n) && Number(n) >= 0) &&
                Buffer.byteLength(JSON.stringify(value)) <= AI_MAX_RESULT_BYTES);
        }
        default:
            return false;
    }
}
