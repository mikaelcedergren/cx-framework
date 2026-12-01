/** The host resolves the policy before enabling optional tracking. */
export type CxCookiePolicy = "opt-in" | "opt-out" | "unknown";
export type CxCookiePurposes =
  "essential" | "statistics" | "marketing" | "both";
export interface CxCookieChoice {
  statistics: boolean;
  marketing: boolean;
}

// A starting policy for sites asking for optional analytics or advertising in these markets.
const DEFAULT_OPT_IN =
  "AT BE BG HR CY CZ DE DK EE ES FI FR GR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK GB".split(
    " ",
  );

/** Use a trusted hosting region, never the visitor's language. Unmapped regions stay quiet and off. */
export function cxCookiePolicyForRegion(
  region: string | null | undefined,
  rules: { optIn?: readonly string[]; optOut?: readonly string[] } = {},
): CxCookiePolicy {
  const code = region?.trim().toUpperCase();
  if (!code || !/^[A-Z]{2}(?:-[A-Z0-9]{1,3})?$/.test(code) || code === "XX")
    return "unknown";
  const country = code.split("-")[0];
  const optIn = rules.optIn ?? DEFAULT_OPT_IN;
  for (const match of new Set([code, country])) {
    if (optIn.includes(match)) return "opt-in";
    if (rules.optOut?.includes(match)) return "opt-out";
  }
  return "unknown";
}
