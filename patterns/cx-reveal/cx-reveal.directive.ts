import {
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
  DestroyRef,
  signal,
} from "@angular/core";

/** A single entrance for each editorial element. Scrolling starts the motion
 * but never pauses it halfway through a sentence. */
@Directive({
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
})
export class CxRevealDirective {
  readonly cxReveal = input<"rise" | "fade">("rise");
  readonly cxRevealOrder = input<"lead" | "follow" | "last">("lead");
  protected readonly state = signal<"visible" | "pending" | "entering">(
    "visible",
  );
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
    afterNextRender(() => {
      const win = this.element.ownerDocument.defaultView;
      if (
        !win?.IntersectionObserver ||
        win.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      this.observer = new win.IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1];
        const bounds = entry.rootBounds;
        // Initial content, restored positions and jumps into the reading area
        // should be immediately legible. Only arm elements below the reader.
        if (
          !bounds ||
          entry.boundingClientRect.top < bounds.top + bounds.height * 0.4
        ) {
          this.show();
        } else if (entry.isIntersecting) {
          this.observer?.disconnect();
          if (this.state() === "pending") this.state.set("entering");
        } else {
          this.state.set("pending");
        }
      });
      this.observer.observe(this.element);
    });
  }

  protected finish(event: AnimationEvent) {
    if (
      event.target === this.element &&
      (event.animationName === "cx-reveal" ||
        event.animationName === "cx-reveal-rise")
    )
      this.show();
  }

  protected show() {
    this.observer?.disconnect();
    this.state.set("visible");
  }
}
