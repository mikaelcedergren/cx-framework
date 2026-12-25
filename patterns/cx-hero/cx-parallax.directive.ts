import {
  Directive,
  ElementRef,
  NgZone,
  afterNextRender,
  booleanAttribute,
  effect,
  inject,
  input,
  signal,
} from "@angular/core";

export const CX_PARALLAX_STRENGTHS = [
  "subtle",
  "default",
  "strong",
  "dramatic",
] as const;
export type CxParallaxStrength = (typeof CX_PARALLAX_STRENGTHS)[number];

const TRAVEL = { subtle: 3, default: 6, strong: 10, dramatic: 14 } as const;

/** A stationary clipped parent frames the media. Reserve the default 114% height
 * in the layout. Stronger presets supply their own additional overscan. */
@Directive({ selector: "[cxParallax]", host: { "[style.scale]": "crop()" } })
export class CxParallaxDirective {
  readonly cxParallax = input(false, { transform: booleanAttribute });
  readonly cxParallaxStrength = input<CxParallaxStrength>("default");
  protected crop() {
    if (!this.cxParallax()) return null;
    const strength = this.cxParallaxStrength();
    if (!CX_PARALLAX_STRENGTHS.includes(strength))
      throw new Error("[cxParallax] Unknown strength.");
    // Translate is relative to the original box. Keep the crop when motion stops.
    return strength === "dramatic" ? 1.18 : strength === "strong" ? 1.1 : null;
  }
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly browserReady = signal(false);

  constructor() {
    afterNextRender(() => this.browserReady.set(true));
    effect((onCleanup) => {
      if (!this.browserReady() || !this.cxParallax()) return;
      const distance = TRAVEL[this.cxParallaxStrength()];
      const layer = this.host.nativeElement;
      const frame = layer.parentElement!;
      const win = layer.ownerDocument.defaultView!;
      this.zone.runOutsideAngular(() => {
        const preference = win.matchMedia("(prefers-reduced-motion: reduce)");
        const bounds = frame.getBoundingClientRect();
        let visible =
          bounds.width > 0 &&
          bounds.height > 0 &&
          bounds.bottom > 0 &&
          bounds.top < win.innerHeight;
        let listening = false;
        let animation = 0;
        let motion: Animation | undefined;
        const update = () => {
          animation = 0;
          const rect = frame.getBoundingClientRect();
          // Match the portfolio pace over the complete viewport passage.
          const progress = Math.max(
            0,
            Math.min(
              1,
              (win.innerHeight - rect.top) / (win.innerHeight + rect.height),
            ),
          );
          motion!.currentTime = progress * 1000;
        };
        const schedule = () => {
          if (!animation) animation = win.requestAnimationFrame(update);
        };
        const stop = () => {
          win.removeEventListener("scroll", schedule, true);
          win.removeEventListener("resize", schedule);
          win.cancelAnimationFrame(animation);
          animation = 0;
          listening = false;
          motion?.cancel();
          motion = undefined;
          layer.style.removeProperty("will-change");
        };
        const sync = () => {
          if (visible && !preference.matches) {
            if (!listening) {
              win.addEventListener("scroll", schedule, {
                passive: true,
                capture: true,
              });
              win.addEventListener("resize", schedule, { passive: true });
              motion = layer.animate(
                [
                  { translate: `0 -${distance}%` },
                  { translate: `0 ${distance}%` },
                ],
                {
                  duration: 1000,
                  easing: "cubic-bezier(0.25, 0.2, 0.75, 0.8)",
                  fill: "both",
                },
              );
              // Scroll owns time; the animation never plays on its own.
              motion.pause();
              layer.style.willChange = "translate";
              listening = true;
              // Set the scroll position before the new animation can paint.
              update();
            }
            schedule();
          } else {
            stop();
          }
        };
        const intersection = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        });
        const resize = new ResizeObserver(() => {
          if (listening) schedule();
        });
        sync();
        intersection.observe(frame);
        resize.observe(frame);
        preference.addEventListener("change", sync);
        onCleanup(() => {
          stop();
          intersection.disconnect();
          resize.disconnect();
          preference.removeEventListener("change", sync);
        });
      });
    });
  }
}
