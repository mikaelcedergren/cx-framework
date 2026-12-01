/** The host resolves the policy before enabling optional tracking. */
export type CxCookiePolicy = "opt-in" | "opt-out" | "unknown";
export type CxCookiePurposes = "essential" | "statistics" | "marketing" | "both";
export interface CxCookieChoice {
    statistics: boolean;
    marketing: boolean;
}
/** Use a trusted hosting region, never the visitor's language. Unmapped regions stay quiet and off. */
export declare function cxCookiePolicyForRegion(region: string | null | undefined, rules?: {
    optIn?: readonly string[];
    optOut?: readonly string[];
}): CxCookiePolicy;
//# sourceMappingURL=cookie-policy.d.ts.map