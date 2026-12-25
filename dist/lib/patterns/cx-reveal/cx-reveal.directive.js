import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef, signal, } from "@angular/core";
import * as i0 from "@angular/core";
/** Editorial entrances replay only after the marked section fully exits. Scrolling starts the motion
 * but never pauses it halfway through a sentence. */
export class CxRevealDirective {
    cxReveal = input("rise", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cxReveal" }] : /* istanbul ignore next */ []));
    cxRevealOrder = input("lead", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cxRevealOrder" }] : /* istanbul ignore next */ []));
    returning = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "returning" }] : /* istanbul ignore next */ []));
    state = signal("visible", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    element = inject(ElementRef).nativeElement;
    observer;
    section = null;
    initialized = false;
    constructor() {
        inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
        afterNextRender(() => {
            const win = this.element.ownerDocument.defaultView;
            if (this.cxReveal() === "none" ||
                !win?.IntersectionObserver ||
                win.matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
            this.section = this.element.closest("[data-cx-reveal-section]");
            this.observer = new win.IntersectionObserver((entries) => {
                for (const entry of entries) {
                    const bounds = entry.rootBounds;
                    if (!bounds) {
                        this.show();
                        continue;
                    }
                    const above = entry.boundingClientRect.bottom <= bounds.top + bounds.height / 2;
                    if (entry.target === this.section && !entry.isIntersecting) {
                        // Leaving just the viewport edge with one paragraph should not
                        // make a small reverse scroll replay an entire reading sequence.
                        this.returning.set(above);
                        this.state.set("pending");
                    }
                    if (entry.target !== this.element)
                        continue;
                    if (!entry.isIntersecting) {
                        if (!this.initialized && (!above || this.section)) {
                            this.returning.set(above);
                            this.state.set("pending");
                        }
                    }
                    else if (this.state() === "pending") {
                        if (!this.section)
                            this.observer?.disconnect();
                        const top = entry.boundingClientRect.top;
                        const bottom = entry.boundingClientRect.bottom;
                        const jump = this.returning()
                            ? bottom > bounds.bottom - bounds.height * 0.4
                            : top < bounds.top + bounds.height * 0.4;
                        if (jump || this.element.matches(":focus-within, :target"))
                            this.show();
                        else
                            this.state.set("entering");
                    }
                    else if (!this.initialized) {
                        this.show();
                    }
                    this.initialized = true;
                }
            });
            if (this.section)
                this.observer.observe(this.section);
            this.observer.observe(this.element);
        });
    }
    finish(event) {
        if (this.state() !== "entering")
            return;
        if (event.target === this.element &&
            ["cx-reveal", "cx-reveal-rise", "cx-reveal-return"].includes(event.animationName))
            this.show();
        if (event.target === this.element.firstElementChild &&
            event.animationName === "cx-reveal-settle")
            this.show();
    }
    show() {
        if (!this.section)
            this.observer?.disconnect();
        this.state.set("visible");
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxRevealDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "22.2.2", type: CxRevealDirective, isStandalone: true, selector: "[cxReveal]", inputs: { cxReveal: { classPropertyName: "cxReveal", publicName: "cxReveal", isSignal: true, isRequired: false, transformFunction: null }, cxRevealOrder: { classPropertyName: "cxRevealOrder", publicName: "cxRevealOrder", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "animationend": "finish($event)", "animationcancel": "finish($event)", "focusin": "show()" }, properties: { "class.cx-entrance-pending": "state() === 'pending'", "class.cx-entrance": "state() === 'entering'", "class.cx-entrance-rise": "cxReveal() === 'rise'", "class.cx-entrance-return": "returning()", "class.cx-entrance-settle": "cxReveal() === 'settle'", "class.cx-entrance-follow": "cxRevealOrder() === 'follow'", "class.cx-entrance-last": "cxRevealOrder() === 'last'" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxRevealDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: "[cxReveal]",
                    host: {
                        "[class.cx-entrance-pending]": "state() === 'pending'",
                        "[class.cx-entrance]": "state() === 'entering'",
                        "[class.cx-entrance-rise]": "cxReveal() === 'rise'",
                        "[class.cx-entrance-return]": "returning()",
                        "[class.cx-entrance-settle]": "cxReveal() === 'settle'",
                        "[class.cx-entrance-follow]": "cxRevealOrder() === 'follow'",
                        "[class.cx-entrance-last]": "cxRevealOrder() === 'last'",
                        "(animationend)": "finish($event)",
                        "(animationcancel)": "finish($event)",
                        "(focusin)": "show()",
                    },
                }]
        }], ctorParameters: () => [], propDecorators: { cxReveal: [{ type: i0.Input, args: [{ isSignal: true, alias: "cxReveal", required: false }] }], cxRevealOrder: [{ type: i0.Input, args: [{ isSignal: true, alias: "cxRevealOrder", required: false }] }] } });
