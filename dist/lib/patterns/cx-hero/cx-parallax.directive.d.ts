import * as i0 from "@angular/core";
export declare const CX_PARALLAX_STRENGTHS: readonly ["subtle", "default", "strong", "dramatic"];
export type CxParallaxStrength = (typeof CX_PARALLAX_STRENGTHS)[number];
/** A stationary clipped parent frames the media. Reserve the default 114% height
 * in the layout. Stronger presets supply their own additional overscan. */
export declare class CxParallaxDirective {
    readonly cxParallax: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    readonly cxParallaxStrength: import("@angular/core").InputSignal<"default" | "strong" | "subtle" | "dramatic">;
    protected crop(): 1.18 | 1.1 | null;
    private readonly host;
    private readonly zone;
    private readonly browserReady;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<CxParallaxDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<CxParallaxDirective, "[cxParallax]", never, { "cxParallax": { "alias": "cxParallax"; "required": false; "isSignal": true; }; "cxParallaxStrength": { "alias": "cxParallaxStrength"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
//# sourceMappingURL=cx-parallax.directive.d.ts.map