import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef, signal, } from "@angular/core";
import * as i0 from "@angular/core";
/** A single entrance for each editorial element. Scrolling starts the motion
 * but never pauses it halfway through a sentence. */
export class CxRevealDirective {
    cxReveal = input("rise", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cxReveal" }] : /* istanbul ignore next */ []));
    cxRevealOrder = input("lead", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cxRevealOrder" }] : /* istanbul ignore next */ []));
    state = signal("visible", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    element = inject(ElementRef).nativeElement;
    observer;
    constructor() {
        inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
        afterNextRender(() => {
            const win = this.element.ownerDocument.defaultView;
            if (!win?.IntersectionObserver ||
                win.matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
            this.observer = new win.IntersectionObserver((entries) => {
                const entry = entries[entries.length - 1];
                const bounds = entry.rootBounds;
                // Initial content, restored positions and jumps into the reading area
                // should be immediately legible. Only arm elements below the reader.
                if (!bounds ||
                    entry.boundingClientRect.top < bounds.top + bounds.height * 0.4) {
                    this.show();
                }
                else if (entry.isIntersecting) {
                    this.observer?.disconnect();
                    if (this.state() === "pending")
                        this.state.set("entering");
                }
                else {
                    this.state.set("pending");
                }
            });
            this.observer.observe(this.element);
        });
    }
    finish(event) {
        if (event.target === this.element &&
            (event.animationName === "cx-reveal" ||
                event.animationName === "cx-reveal-rise"))
            this.show();
    }
    show() {
        this.observer?.disconnect();
        this.state.set("visible");
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxRevealDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "22.2.2", type: CxRevealDirective, isStandalone: true, selector: "[cxReveal]", inputs: { cxReveal: { classPropertyName: "cxReveal", publicName: "cxReveal", isSignal: true, isRequired: false, transformFunction: null }, cxRevealOrder: { classPropertyName: "cxRevealOrder", publicName: "cxRevealOrder", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "animationend": "finish($event)", "animationcancel": "finish($event)", "focusin": "show()" }, properties: { "class.cx-entrance-pending": "state() === 'pending'", "class.cx-entrance": "state() === 'entering'", "class.cx-entrance-rise": "cxReveal() === 'rise'", "class.cx-entrance-follow": "cxRevealOrder() === 'follow'", "class.cx-entrance-last": "cxRevealOrder() === 'last'" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxRevealDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: "[cxReveal]",
                    host: {
                        "[class.cx-entrance-pending]": "state() === 'pending'",
                        "[class.cx-entrance]": "state() === 'entering'",
                        "[class.cx-entrance-rise]": "cxReveal() === 'rise'",
                        "[class.cx-entrance-follow]": "cxRevealOrder() === 'follow'",
                        "[class.cx-entrance-last]": "cxRevealOrder() === 'last'",
                        "(animationend)": "finish($event)",
                        "(animationcancel)": "finish($event)",
                        "(focusin)": "show()",
                    },
                }]
        }], ctorParameters: () => [], propDecorators: { cxReveal: [{ type: i0.Input, args: [{ isSignal: true, alias: "cxReveal", required: false }] }], cxRevealOrder: [{ type: i0.Input, args: [{ isSignal: true, alias: "cxRevealOrder", required: false }] }] } });
