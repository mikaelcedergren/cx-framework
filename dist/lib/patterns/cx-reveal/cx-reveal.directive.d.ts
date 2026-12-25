import * as i0 from "@angular/core";
/** Editorial entrances replay only after the marked section fully exits. Scrolling starts the motion
 * but never pauses it halfway through a sentence. */
export declare class CxRevealDirective {
    readonly cxReveal: import("@angular/core").InputSignal<"none" | "rise" | "fade" | "settle">;
    readonly cxRevealOrder: import("@angular/core").InputSignal<"last" | "lead" | "follow">;
    protected readonly returning: import("@angular/core").WritableSignal<boolean>;
    protected readonly state: import("@angular/core").WritableSignal<"pending" | "visible" | "entering">;
    private readonly element;
    private observer?;
    private section;
    private initialized;
    constructor();
    protected finish(event: AnimationEvent): void;
    protected show(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CxRevealDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<CxRevealDirective, "[cxReveal]", never, { "cxReveal": { "alias": "cxReveal"; "required": false; "isSignal": true; }; "cxRevealOrder": { "alias": "cxRevealOrder"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
//# sourceMappingURL=cx-reveal.directive.d.ts.map