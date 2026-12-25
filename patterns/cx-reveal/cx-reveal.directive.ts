import {
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
  DestroyRef,
  signal,
} from "@angular/core";

/** Editorial entrances replay only after the marked section fully exits. Scrolling starts the motion
 * but never pauses it halfway through a sentence. */
@Directive({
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
})
export class CxRevealDirective {
  readonly cxReveal = input<"rise" | "fade" | "settle" | "none">("rise");
  readonly cxRevealOrder = input<"lead" | "follow" | "last">("lead");
  protected readonly returning = signal(false);
  protected readonly state = signal<"visible" | "pending" | "entering">(
    "visible",
  );
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private section: Element | null = null;
  private initialized = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
    afterNextRender(() => {
      const win = this.element.ownerDocument.defaultView;
      if (
        this.cxReveal() === "none" ||
        !win?.IntersectionObserver ||
        win.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      this.section = this.element.closest("[data-cx-reveal-section]");
      this.observer = new win.IntersectionObserver((entries) => {
        for (const entry of entries) {
          const bounds = entry.rootBounds;
          if (!bounds) {
            this.show();
            continue;
          }
          const above =
            entry.boundingClientRect.bottom <= bounds.top + bounds.height / 2;
          if (entry.target === this.section && !entry.isIntersecting) {
            // Leaving just the viewport edge with one paragraph should not
            // make a small reverse scroll replay an entire reading sequence.
            this.returning.set(above);
            this.state.set("pending");
          }
          if (entry.target !== this.element) continue;
          if (!entry.isIntersecting) {
            if (!this.initialized && (!above || this.section)) {
              this.returning.set(above);
              this.state.set("pending");
            }
          } else if (this.state() === "pending") {
            if (!this.section) this.observer?.disconnect();
            const top = entry.boundingClientRect.top;
            const bottom = entry.boundingClientRect.bottom;
            const jump = this.returning()
              ? bottom > bounds.bottom - bounds.height * 0.4
              : top < bounds.top + bounds.height * 0.4;
            if (jump || this.element.matches(":focus-within, :target"))
              this.show();
            else this.state.set("entering");
          } else if (!this.initialized) {
            this.show();
          }
          this.initialized = true;
        }
      });
      if (this.section) this.observer.observe(this.section);
      this.observer.observe(this.element);
    });
  }

  protected finish(event: AnimationEvent) {
    if (this.state() !== "entering") return;
    if (
      event.target === this.element &&
      ["cx-reveal", "cx-reveal-rise", "cx-reveal-return"].includes(
        event.animationName,
      )
    )
      this.show();
    if (
      event.target === this.element.firstElementChild &&
      event.animationName === "cx-reveal-settle"
    )
      this.show();
  }

  protected show() {
    if (!this.section) this.observer?.disconnect();
    this.state.set("visible");
  }
}
