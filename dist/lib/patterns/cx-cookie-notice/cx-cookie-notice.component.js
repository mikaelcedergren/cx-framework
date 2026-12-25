import { DOCUMENT } from "@angular/common";
import { afterNextRender, afterRenderEffect, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, Injector, input, output, signal, viewChild, } from "@angular/core";
import { CxButtonComponent } from "../../primitives/actions/cx-button/index.js";
import { CxIconButtonComponent } from "../../primitives/actions/cx-icon-button/index.js";
import { CxCheckboxComponent } from "../../primitives/inputs/cx-checkbox/index.js";
import { CxInlineComponent } from "../../primitives/layout/cx-inline/index.js";
import { CxStackComponent } from "../../primitives/layout/cx-stack/index.js";
import { CxPopoverComponent } from "../../primitives/overlay/cx-popover/index.js";
import { CxHostVisibilityObserver } from "../../primitives/shared/host-visibility.js";
import { COOKIE_COPY } from "./cookie-copy.js";
import { CookiePreferences } from "./cookie-preferences.js";
import * as i0 from "@angular/core";
export class CxCookieNoticeComponent {
    purposes = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "purposes" }] : /* istanbul ignore next */ []));
    policy = input("unknown", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "policy" }] : /* istanbul ignore next */ []));
    policyHref = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "policyHref" }] : /* istanbul ignore next */ []));
    statisticsProvider = input("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statisticsProvider" }] : /* istanbul ignore next */ []));
    enquiries = input(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "enquiries" }] : /* istanbul ignore next */ []));
    /** Only affects unanswered boxes in the Settings draft. Never grants consent. */
    initiallyChecked = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "initiallyChecked" }] : /* istanbul ignore next */ []));
    expiryDays = input(/* @ts-ignore */
    ...(ngDevMode ? [undefined, { debugName: "expiryDays" }] : /* istanbul ignore next */ []));
    language = input(/* @ts-ignore */
    ...(ngDevMode ? [undefined, { debugName: "language" }] : /* istanbul ignore next */ []));
    consentChange = output();
    document = inject(DOCUMENT);
    injector = inject(Injector);
    host = inject(ElementRef).nativeElement;
    destroyRef = inject(DestroyRef);
    preferences = inject(CookiePreferences);
    popover = viewChild(CxPopoverComponent, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "popover" }] : /* istanbul ignore next */ []));
    pageLanguage = signal(this.document.documentElement.lang || "en", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pageLanguage" }] : /* istanbul ignore next */ []));
    text = computed(() => {
        const code = (this.language() || this.pageLanguage())
            .toLowerCase()
            .split("-")[0];
        return Object.hasOwn(COOKIE_COPY, code)
            ? COOKIE_COPY[code]
            : COOKIE_COPY.en;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []));
    statistics = computed(() => ["both", "statistics"].includes(this.purposes()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statistics" }] : /* istanbul ignore next */ []));
    marketing = computed(() => ["both", "marketing"].includes(this.purposes()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "marketing" }] : /* istanbul ignore next */ []));
    consent = computed(() => ({
        statistics: this.statistics() &&
            (this.preferences.saved().statistics ?? this.policy() === "opt-out"),
        marketing: this.marketing() &&
            (this.preferences.saved().marketing ?? this.policy() === "opt-out"),
    }), { ...(ngDevMode ? { debugName: "consent" } : /* istanbul ignore next */ {}), equal: (a, b) => a.statistics === b.statistics && a.marketing === b.marketing });
    unanswered = computed(() => {
        const saved = this.preferences.saved();
        return ((this.statistics() && saved.statistics === undefined) ||
            (this.marketing() && saved.marketing === undefined));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "unanswered" }] : /* istanbul ignore next */ []));
    opened = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "opened" }] : /* istanbul ignore next */ []));
    singlePurposeAllowed = computed(() => this.statistics() ? this.consent().statistics : this.consent().marketing, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "singlePurposeAllowed" }] : /* istanbul ignore next */ []));
    draft = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "draft" }] : /* istanbul ignore next */ []));
    selection = computed(() => ({
        ...(this.initiallyChecked()
            ? { statistics: true, marketing: true, ...this.preferences.saved() }
            : this.consent()),
        ...this.draft(),
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selection" }] : /* istanbul ignore next */ []));
    visible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
    dock = signal({ gap: 0, width: 0 }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dock" }] : /* istanbul ignore next */ []));
    atTop = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "atTop" }] : /* istanbul ignore next */ []));
    opener = signal(undefined, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "opener" }] : /* istanbul ignore next */ []));
    open = computed(() => this.preferences.ready() &&
        this.visible() &&
        this.purposes() !== "essential" &&
        (this.opened() || (this.policy() === "opt-in" && this.unanswered())), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    body = computed(() => {
        const copy = this.text();
        if (this.purposes() === "both")
            return this.format(copy.body);
        if (this.marketing())
            return copy.metaBody;
        const purpose = this.statisticsProvider().trim()
            ? copy.statisticsHint
            : copy.statisticsBody;
        return this.format(purpose) + " " + copy.changeChoices;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "body" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            if (this.preferences.ready())
                this.consentChange.emit(this.consent());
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
            const visibility = new CxHostVisibilityObserver(this.host, (value) => this.visible.set(value));
            visibility.start();
            this.destroyRef.onDestroy(() => {
                langObserver.disconnect();
                visibility.stop();
            });
        });
        afterRenderEffect((onCleanup) => {
            if (!this.open())
                return;
            const root = this.document.documentElement;
            const update = () => {
                const style = this.document.defaultView.getComputedStyle(root);
                const gap = parseFloat(style.getPropertyValue("--space-md"));
                const width = Math.min(parseFloat(style.getPropertyValue("--content-width-sm")), Math.max(0, root.clientWidth - 2 * gap));
                this.dock.set({ gap, width });
            };
            update();
            const observer = new ResizeObserver(update);
            observer.observe(root);
            const avoidFocus = (event) => {
                const target = event.target;
                const surface = this.popover()?.surfaceElement();
                if (!(target instanceof HTMLElement) ||
                    !surface ||
                    surface.contains(target))
                    return;
                const control = target.getBoundingClientRect();
                const notice = surface.getBoundingClientRect();
                if (control.left < notice.right &&
                    control.right > notice.left &&
                    control.top < notice.bottom &&
                    control.bottom > notice.top) {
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
    format(template) {
        return template
            .replace(/\[(.*?)\]/g, (_, phrase) => this.enquiries() ? phrase : "")
            .replace("{provider}", () => this.statisticsProvider().trim());
    }
    /** Opens this notice from another link or button and restores focus to that control. */
    openSettings(event) {
        if (this.purposes() === "essential")
            return;
        if (event instanceof MouseEvent &&
            (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey))
            return;
        event?.preventDefault();
        const trigger = event?.target instanceof Element
            ? event.target.closest("a,button")
            : null;
        const owner = trigger ?? event?.currentTarget ?? this.document.activeElement;
        this.draft.set({});
        this.atTop.set(false);
        this.opener.set(owner instanceof HTMLElement ? owner : undefined);
        this.showChoices();
    }
    showChoices() {
        this.opened.set(true);
        this.focusAfterRender(this.purposes() === "both" ? "input" : "button");
    }
    back() {
        this.close();
        if (this.open())
            this.focusAfterRender("button");
    }
    focusAfterRender(selector) {
        afterNextRender(() => this.popover()
            ?.surfaceElement()
            ?.querySelector(selector)
            ?.focus({ preventScroll: true }), { injector: this.injector });
    }
    toggle(purpose, selected) {
        this.draft.update((value) => ({ ...value, [purpose]: selected }));
    }
    choose(action) {
        const choice = {};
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
    dismiss() {
        if (this.policy() === "opt-in" && this.unanswered()) {
            // Escape declines only unanswered purposes and preserves prior decisions.
            const saved = this.preferences.saved();
            this.preferences.save({
                ...(this.statistics() && saved.statistics === undefined
                    ? { statistics: false }
                    : {}),
                ...(this.marketing() && saved.marketing === undefined
                    ? { marketing: false }
                    : {}),
            }, this.expiryDays());
        }
        this.close();
    }
    close() {
        this.opened.set(false);
        this.draft.set({});
        this.atTop.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxCookieNoticeComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "22.2.2", type: CxCookieNoticeComponent, isStandalone: true, selector: "cx-cookie-notice", inputs: { purposes: { classPropertyName: "purposes", publicName: "purposes", isSignal: true, isRequired: true, transformFunction: null }, policy: { classPropertyName: "policy", publicName: "policy", isSignal: true, isRequired: false, transformFunction: null }, policyHref: { classPropertyName: "policyHref", publicName: "policyHref", isSignal: true, isRequired: true, transformFunction: null }, statisticsProvider: { classPropertyName: "statisticsProvider", publicName: "statisticsProvider", isSignal: true, isRequired: false, transformFunction: null }, enquiries: { classPropertyName: "enquiries", publicName: "enquiries", isSignal: true, isRequired: false, transformFunction: null }, initiallyChecked: { classPropertyName: "initiallyChecked", publicName: "initiallyChecked", isSignal: true, isRequired: false, transformFunction: null }, expiryDays: { classPropertyName: "expiryDays", publicName: "expiryDays", isSignal: true, isRequired: false, transformFunction: null }, language: { classPropertyName: "language", publicName: "language", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { consentChange: "consentChange" }, viewQueries: [{ propertyName: "popover", first: true, predicate: CxPopoverComponent, descendants: true, isSignal: true }], ngImport: i0, template: "@if (purposes() !== \"essential\") {\n  <a [href]=\"policyHref()\" (click)=\"openSettings($event)\">{{\n    text().settings\n  }}</a>\n  <cx-popover\n    [open]=\"open()\"\n    [showBackdrop]=\"false\"\n    [owner]=\"opener()\"\n    role=\"region\"\n    [ariaLabel]=\"text().settings\"\n    [left]=\"dock().gap\"\n    [width]=\"dock().width\"\n    [bottom]=\"atTop() ? undefined : dock().gap\"\n    [top]=\"atTop() ? dock().gap : undefined\"\n    (backdropPressed)=\"dismiss()\"\n  >\n    <cx-stack class=\"cx-p-md\" gap=\"md\">\n      <cx-inline [justify]=\"opened() ? 'start' : 'between'\" [wrap]=\"true\">\n        @if (purposes() === \"both\" && opened()) {\n          <cx-icon-button\n            icon=\"arrow-left\"\n            variant=\"transparent\"\n            [ariaLabel]=\"text().back\"\n            (pressed)=\"back()\"\n          />\n        }\n        <h2>{{ text().title }}</h2>\n        @if (purposes() === \"both\" && !opened()) {\n          <cx-button\n            [text]=\"text().customise\"\n            [transparent]=\"true\"\n            (pressed)=\"showChoices()\"\n          />\n        }\n      </cx-inline>\n      <p>{{ body() }}</p>\n      @if (purposes() === \"both\" && opened()) {\n        <cx-checkbox\n          [text]=\"text().statistics\"\n          [hint]=\"\n            statisticsProvider().trim() ? format(text().statisticsHint) : ''\n          \"\n          [selected]=\"selection().statistics\"\n          (selectedChange)=\"toggle('statistics', $event)\"\n        />\n\n        <cx-checkbox\n          [text]=\"text().marketing\"\n          [hint]=\"format(text().marketingHint)\"\n          [selected]=\"selection().marketing\"\n          (selectedChange)=\"toggle('marketing', $event)\"\n        />\n      }\n      @if (opened() && purposes() !== \"both\") {\n        <p>{{ singlePurposeAllowed() ? text().enabled : text().disabled }}</p>\n      }\n      <a [href]=\"policyHref()\">{{ text().details }}</a>\n      <cx-inline gap=\"sm\" justify=\"between\" [wrap]=\"true\">\n        @if (purposes() === \"both\") {\n          <cx-button [text]=\"text().declineAll\" (pressed)=\"choose('decline')\" />\n          @if (opened()) {\n            <cx-button\n              [text]=\"text().save\"\n              mood=\"primary\"\n              (pressed)=\"choose('save')\"\n            />\n          } @else {\n            <cx-button\n              [text]=\"text().allowAll\"\n              mood=\"primary\"\n              (pressed)=\"choose('allow')\"\n            />\n          }\n        } @else {\n          <cx-button [text]=\"text().decline\" (pressed)=\"choose('decline')\" />\n          <cx-button\n            [text]=\"text().allow\"\n            mood=\"primary\"\n            (pressed)=\"choose('allow')\"\n          />\n        }\n      </cx-inline>\n    </cx-stack>\n  </cx-popover>\n}\n", styles: ["h2{margin:0;color:inherit;font-size:var(--font-size-title-3)}p{margin:0;font-size:var(--font-size-body)}a{color:inherit;text-decoration:underline}"], dependencies: [{ kind: "component", type: CxButtonComponent, selector: "cx-button", inputs: ["text", "mood", "icon", "appendIcon", "shortcutParts", "href", "type", "size", "ariaLabel", "disabled", "variant", "layout", "transparent", "rounded", "loading"], outputs: ["pressed"] }, { kind: "component", type: CxCheckboxComponent, selector: "cx-checkbox", inputs: ["text", "ariaLabel", "hint", "disabled", "selected", "value"], outputs: ["selectedChange", "valueChange", "focusChange"] }, { kind: "component", type: CxIconButtonComponent, selector: "cx-icon-button", inputs: ["icon", "ariaLabel", "role", "ariaHasPopup", "ariaExpanded", "ariaControls", "mood", "variant", "size", "selected", "ariaPressed", "rounded", "disabled", "badgeValue", "block", "loading", "countdown"], outputs: ["pressed", "countdownChange"] }, { kind: "component", type: CxInlineComponent, selector: "cx-inline", inputs: ["gap", "gapMobile", "align", "justify", "wrap"] }, { kind: "component", type: CxPopoverComponent, selector: "cx-popover", inputs: ["open", "showBackdrop", "owner", "surfaceId", "role", "ariaLabel", "heading", "left", "top", "bottom", "width", "minWidth", "maxWidth", "maxHeight", "placement", "surfaceVariant"], outputs: ["backdropPressed"] }, { kind: "component", type: CxStackComponent, selector: "cx-stack", inputs: ["gap", "gapMobile", "align", "justify"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxCookieNoticeComponent, decorators: [{
            type: Component,
            args: [{ selector: "cx-cookie-notice", imports: [
                        CxButtonComponent,
                        CxCheckboxComponent,
                        CxIconButtonComponent,
                        CxInlineComponent,
                        CxPopoverComponent,
                        CxStackComponent,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (purposes() !== \"essential\") {\n  <a [href]=\"policyHref()\" (click)=\"openSettings($event)\">{{\n    text().settings\n  }}</a>\n  <cx-popover\n    [open]=\"open()\"\n    [showBackdrop]=\"false\"\n    [owner]=\"opener()\"\n    role=\"region\"\n    [ariaLabel]=\"text().settings\"\n    [left]=\"dock().gap\"\n    [width]=\"dock().width\"\n    [bottom]=\"atTop() ? undefined : dock().gap\"\n    [top]=\"atTop() ? dock().gap : undefined\"\n    (backdropPressed)=\"dismiss()\"\n  >\n    <cx-stack class=\"cx-p-md\" gap=\"md\">\n      <cx-inline [justify]=\"opened() ? 'start' : 'between'\" [wrap]=\"true\">\n        @if (purposes() === \"both\" && opened()) {\n          <cx-icon-button\n            icon=\"arrow-left\"\n            variant=\"transparent\"\n            [ariaLabel]=\"text().back\"\n            (pressed)=\"back()\"\n          />\n        }\n        <h2>{{ text().title }}</h2>\n        @if (purposes() === \"both\" && !opened()) {\n          <cx-button\n            [text]=\"text().customise\"\n            [transparent]=\"true\"\n            (pressed)=\"showChoices()\"\n          />\n        }\n      </cx-inline>\n      <p>{{ body() }}</p>\n      @if (purposes() === \"both\" && opened()) {\n        <cx-checkbox\n          [text]=\"text().statistics\"\n          [hint]=\"\n            statisticsProvider().trim() ? format(text().statisticsHint) : ''\n          \"\n          [selected]=\"selection().statistics\"\n          (selectedChange)=\"toggle('statistics', $event)\"\n        />\n\n        <cx-checkbox\n          [text]=\"text().marketing\"\n          [hint]=\"format(text().marketingHint)\"\n          [selected]=\"selection().marketing\"\n          (selectedChange)=\"toggle('marketing', $event)\"\n        />\n      }\n      @if (opened() && purposes() !== \"both\") {\n        <p>{{ singlePurposeAllowed() ? text().enabled : text().disabled }}</p>\n      }\n      <a [href]=\"policyHref()\">{{ text().details }}</a>\n      <cx-inline gap=\"sm\" justify=\"between\" [wrap]=\"true\">\n        @if (purposes() === \"both\") {\n          <cx-button [text]=\"text().declineAll\" (pressed)=\"choose('decline')\" />\n          @if (opened()) {\n            <cx-button\n              [text]=\"text().save\"\n              mood=\"primary\"\n              (pressed)=\"choose('save')\"\n            />\n          } @else {\n            <cx-button\n              [text]=\"text().allowAll\"\n              mood=\"primary\"\n              (pressed)=\"choose('allow')\"\n            />\n          }\n        } @else {\n          <cx-button [text]=\"text().decline\" (pressed)=\"choose('decline')\" />\n          <cx-button\n            [text]=\"text().allow\"\n            mood=\"primary\"\n            (pressed)=\"choose('allow')\"\n          />\n        }\n      </cx-inline>\n    </cx-stack>\n  </cx-popover>\n}\n", styles: ["h2{margin:0;color:inherit;font-size:var(--font-size-title-3)}p{margin:0;font-size:var(--font-size-body)}a{color:inherit;text-decoration:underline}"] }]
        }], ctorParameters: () => [], propDecorators: { purposes: [{ type: i0.Input, args: [{ isSignal: true, alias: "purposes", required: true }] }], policy: [{ type: i0.Input, args: [{ isSignal: true, alias: "policy", required: false }] }], policyHref: [{ type: i0.Input, args: [{ isSignal: true, alias: "policyHref", required: true }] }], statisticsProvider: [{ type: i0.Input, args: [{ isSignal: true, alias: "statisticsProvider", required: false }] }], enquiries: [{ type: i0.Input, args: [{ isSignal: true, alias: "enquiries", required: false }] }], initiallyChecked: [{ type: i0.Input, args: [{ isSignal: true, alias: "initiallyChecked", required: false }] }], expiryDays: [{ type: i0.Input, args: [{ isSignal: true, alias: "expiryDays", required: false }] }], language: [{ type: i0.Input, args: [{ isSignal: true, alias: "language", required: false }] }], consentChange: [{ type: i0.Output, args: ["consentChange"] }], popover: [{ type: i0.ViewChild, args: [i0.forwardRef(() => CxPopoverComponent), { isSignal: true }] }] } });
