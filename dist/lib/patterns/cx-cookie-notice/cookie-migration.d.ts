import type { CxCookieChoice } from "./cookie-policy";
export declare const KEY = "cx-cookie-preferences-v1";
export declare const PURPOSES: readonly ["statistics", "marketing"];
export type CxCookiePreferenceImport = Partial<CxCookieChoice> & {
    expiresAt?: Partial<Record<keyof CxCookieChoice, number>>;
};
export declare function current(record: CxCookiePreferenceImport | null, now: number): CxCookiePreferenceImport;
/** Import once, before mounting the notice. Absolute expiry timestamps are milliseconds. */
export declare function cxImportCookiePreferences(storage: Storage, previous: CxCookiePreferenceImport): void;
//# sourceMappingURL=cookie-migration.d.ts.map