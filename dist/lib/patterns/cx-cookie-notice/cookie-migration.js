export const KEY = "cx-cookie-preferences-v1";
export const PURPOSES = ["statistics", "marketing"];
export function current(record, now) {
    const valid = {};
    for (const purpose of PURPOSES) {
        const value = record?.[purpose];
        if (typeof value !== "boolean")
            continue;
        const end = record?.expiresAt?.[purpose];
        if (end !== undefined) {
            if (!Number.isFinite(end) || end <= now)
                continue;
            (valid.expiresAt ??= {})[purpose] = end;
        }
        valid[purpose] = value;
    }
    return valid;
}
/** Import once, before mounting the notice. Absolute expiry timestamps are milliseconds. */
export function cxImportCookiePreferences(storage, previous) {
    if (storage.getItem(KEY) !== null)
        return;
    const valid = current(previous, Date.now());
    if (Object.keys(valid).length)
        storage.setItem(KEY, JSON.stringify(valid));
}
