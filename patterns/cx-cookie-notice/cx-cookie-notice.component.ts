import { DOCUMENT } from "@angular/common";
import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";
import { CxButtonComponent } from "../../primitives/actions/cx-button";
import { CxIconButtonComponent } from "../../primitives/actions/cx-icon-button";
import { CxCheckboxComponent } from "../../primitives/inputs/cx-checkbox";
import { CxInlineComponent } from "../../primitives/layout/cx-inline";
import { CxStackComponent } from "../../primitives/layout/cx-stack";
import { CxPopoverComponent } from "../../primitives/overlay/cx-popover";
import { CxHostVisibilityObserver } from "../../primitives/shared/host-visibility";
import { COOKIE_COPY } from "./cookie-copy";
import { CookiePreferences } from "./cookie-preferences";
import type {
  CxCookieChoice,
  CxCookiePolicy,
  CxCookiePurposes,
} from "./cookie-policy";

@Component({
  selector: "cx-cookie-notice",
  imports: [
    CxButtonComponent,
    CxCheckboxComponent,
    CxIconButtonComponent,
    CxInlineComponent,
    CxPopoverComponent,
    CxStackComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./cx-cookie-notice.component.html",
  styleUrl: "./cx-cookie-notice.component.scss",
})
export class CxCookieNoticeComponent {
  readonly purposes = input.required<CxCookiePurposes>();
  readonly policy = input<CxCookiePolicy>("unknown");
  readonly policyHref = input.required<string>();
  readonly statisticsProvider = input("");
  readonly enquiries = input(true);
  /** Only affects unanswered boxes in the Settings draft. Never grants consent. */
  readonly initiallyChecked = input(false);
  readonly expiryDays = input<number>();
  readonly language = input<string>();
  readonly consentChange = output<CxCookieChoice>();

  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private readonly preferences = inject(CookiePreferences);
  private readonly popover = viewChild(CxPopoverComponent);
  private readonly pageLanguage = signal(
    this.document.documentElement.lang || "en",
  );
  protected readonly text = computed(() => {
    const code = (this.language() || this.pageLanguage())
      .toLowerCase()
      .split("-")[0];
    return Object.hasOwn(COOKIE_COPY, code)
      ? COOKIE_COPY[code as keyof typeof COOKIE_COPY]
      : COOKIE_COPY.en;
  });
  protected readonly statistics = computed(() =>
    ["both", "statistics"].includes(this.purposes()),
  );
  protected readonly marketing = computed(() =>
    ["both", "marketing"].includes(this.purposes()),
  );
  private readonly consent = computed<CxCookieChoice>(
    () => ({
      statistics:
        this.statistics() &&
        (this.preferences.saved().statistics ?? this.policy() === "opt-out"),
      marketing:
        this.marketing() &&
        (this.preferences.saved().marketing ?? this.policy() === "opt-out"),
    }),
    {
      equal: (a, b) =>
        a.statistics === b.statistics && a.marketing === b.marketing,
    },
  );
  private readonly unanswered = computed(() => {
    const saved = this.preferences.saved();
    return (
      (this.statistics() && saved.statistics === undefined) ||
      (this.marketing() && saved.marketing === undefined)
    );
  });

  protected readonly opened = signal(false);
  protected readonly singlePurposeAllowed = computed(() =>
    this.statistics() ? this.consent().statistics : this.consent().marketing,
  );
  private readonly draft = signal<Partial<CxCookieChoice>>({});
  protected readonly selection = computed(() => ({
    ...(this.initiallyChecked()
      ? { statistics: true, marketing: true, ...this.preferences.saved() }
      : this.consent()),
    ...this.draft(),
  }));
  protected readonly visible = signal(false);
  protected readonly dock = signal({ gap: 0, width: 0 });
  protected readonly atTop = signal(false);
  protected readonly opener = signal<HTMLElement | undefined>(undefined);
  protected readonly open = computed(
    () =>
      this.preferences.ready() &&
      this.visible() &&
      this.purposes() !== "essential" &&
      (this.opened() || (this.policy() === "opt-in" && this.unanswered())),
  );
  protected readonly body = computed(() => {
    const copy = this.text();
    if (this.purposes() === "both") return this.format(copy.body);
    if (this.marketing()) return copy.metaBody;
    const purpose = this.statisticsProvider().trim()
      ? copy.statisticsHint
      : copy.statisticsBody;
    return this.format(purpose) + " " + copy.changeChoices;
  });

  constructor() {
    effect(() => {
      if (this.preferences.ready()) this.consentChange.emit(this.consent());
    });
    afterNextRender(() => {
      const root = this.document.documentElement;
      const syncLanguage = () => this.pageLanguage.set(root.lang || "en");
      syncLanguage();
      const langObserver = new MutationObserver(syncLanguage);
      langObserver.observe(root, {
        attributes: true,
        attributeFilter: ["lang"],
      });
      const visibility = new CxHostVisibilityObserver(this.host, (value) =>
        this.visible.set(value),
      );
      visibility.start();
      this.destroyRef.onDestroy(() => {
        langObserver.disconnect();
        visibility.stop();
      });
    });
    afterRenderEffect((onCleanup) => {
      if (!this.open()) return;
      const root = this.document.documentElement;
      const update = () => {
        const style = this.document.defaultView!.getComputedStyle(root);
        const gap = parseFloat(style.getPropertyValue("--space-md"));
        const width = Math.min(
          parseFloat(style.getPropertyValue("--content-width-sm")),
          Math.max(0, root.clientWidth - 2 * gap),
        );
        this.dock.set({ gap, width });
      };
      update();
      const observer = new ResizeObserver(update);
      observer.observe(root);
      const avoidFocus = (event: FocusEvent) => {
        const target = event.target;
        const surface = this.popover()?.surfaceElement();
        if (
          !(target instanceof HTMLElement) ||
          !surface ||
          surface.contains(target)
        )
          return;
        const control = target.getBoundingClientRect();
        const notice = surface.getBoundingClientRect();
        if (
          control.left < notice.right &&
          control.right > notice.left &&
          control.top < notice.bottom &&
          control.bottom > notice.top
        ) {
          this.atTop.set(control.top > root.clientHeight / 2);
        }
      };
      this.document.addEventListener("focusin", avoidFocus);
      onCleanup(() => {
        observer.disconnect();
        this.document.removeEventListener("focusin", avoidFocus);
      });
    });
  }

  protected format(template: string): string {
    return template
      .replace(/\[(.*?)\]/g, (_, phrase: string) =>
        this.enquiries() ? phrase : "",
      )
      .replace("{provider}", () => this.statisticsProvider().trim());
  }

  /** Opens this notice from another link or button and restores focus to that control. */
  public openSettings(event?: Event): void {
    if (this.purposes() === "essential") return;
    if (
      event instanceof MouseEvent &&
      (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
    )
      return;
    event?.preventDefault();
    const trigger =
      event?.target instanceof Element
        ? event.target.closest<HTMLElement>("a,button")
        : null;
    const owner =
      trigger ?? event?.currentTarget ?? this.document.activeElement;
    this.draft.set({});
    this.atTop.set(false);
    this.opener.set(owner instanceof HTMLElement ? owner : undefined);
    this.showChoices();
  }

  protected showChoices(): void {
    this.opened.set(true);
    this.focusAfterRender(this.purposes() === "both" ? "input" : "button");
  }

  protected back(): void {
    this.close();
    if (this.open()) this.focusAfterRender("button");
  }

  private focusAfterRender(selector: "input" | "button"): void {
    afterNextRender(
      () =>
        this.popover()
          ?.surfaceElement()
          ?.querySelector<HTMLElement>(selector)
          ?.focus({ preventScroll: true }),
      { injector: this.injector },
    );
  }

  protected toggle(purpose: keyof CxCookieChoice, selected: boolean): void {
    this.draft.update((value) => ({ ...value, [purpose]: selected }));
  }

  protected choose(action: "allow" | "decline" | "save"): void {
    const choice: Partial<CxCookieChoice> = {};
    const allow = action === "allow";
    if (this.statistics())
      choice.statistics =
        allow || (action === "save" && this.selection().statistics);
    if (this.marketing())
      choice.marketing =
        allow || (action === "save" && this.selection().marketing);
    this.preferences.save(choice, this.expiryDays());
    this.close();
  }

  protected dismiss(): void {
    if (this.policy() === "opt-in" && this.unanswered()) {
      // Escape declines only unanswered purposes and preserves prior decisions.
      const saved = this.preferences.saved();
      this.preferences.save(
        {
          ...(this.statistics() && saved.statistics === undefined
            ? { statistics: false }
            : {}),
          ...(this.marketing() && saved.marketing === undefined
            ? { marketing: false }
            : {}),
        },
        this.expiryDays(),
      );
    }
    this.close();
  }

  private close(): void {
    this.opened.set(false);
    this.draft.set({});
    this.atTop.set(false);
  }
}
