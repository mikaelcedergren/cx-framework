import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, afterRenderEffect, computed, signal, viewChild, viewChildren, } from '@angular/core';
import { CxMenuComponent, CxMenuTriggerDirective } from '../../primitives/overlay/cx-menu/index.js';
import { CxButtonComponent } from '../../primitives/actions/cx-button/index.js';
import * as i0 from "@angular/core";
export class CxActionBarComponent {
    data$ = signal(undefined, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "data$" }] : /* istanbul ignore next */ []));
    set data(value) {
        if (value == null) {
            this.data$.set(undefined);
            return;
        }
        if (!Number.isInteger(value.count) || value.count <= 0) {
            throw new Error('[cx-action-bar] data.count must be a positive integer when data is supplied.');
        }
        if (!Array.isArray(value.menu)) {
            throw new Error('[cx-action-bar] data.menu must be an array.');
        }
        const actionIds = new Set();
        for (const group of value.menu) {
            if (!Array.isArray(group.items)) {
                throw new Error('[cx-action-bar] every group requires an items array.');
            }
            for (const item of group.items) {
                const id = item.id?.trim();
                if (!id) {
                    throw new Error('[cx-action-bar] every action requires a non-empty id.');
                }
                if (actionIds.has(id)) {
                    throw new Error(`[cx-action-bar] action ids must be unique; received "${id}" more than once.`);
                }
                if (!item.name?.trim()) {
                    throw new Error(`[cx-action-bar] Action "${id}" needs a visible name.`);
                }
                actionIds.add(id);
            }
        }
        this.data$.set(value);
    }
    deselectAll = new EventEmitter();
    action = new EventEmitter();
    frame = viewChild('frame', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "frame" }] : /* istanbul ignore next */ []));
    bar = viewChild('bar', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bar" }] : /* istanbul ignore next */ []));
    rail = viewChild('rail', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rail" }] : /* istanbul ignore next */ []));
    slots = viewChildren('slot', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "slots" }] : /* istanbul ignore next */ []));
    more = viewChild('more', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "more" }] : /* istanbul ignore next */ []));
    limit = signal(4, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "limit" }] : /* istanbul ignore next */ []));
    candidates = computed(() => (this.data$()?.menu ?? [])
        .filter(group => group.items.length)
        .flatMap((group, groupIndex) => group.items.map((item, index) => ({
        item, startsGroup: groupIndex > 0 && index === 0,
    })))
        .slice(0, 4), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "candidates" }] : /* istanbul ignore next */ []));
    visibleCount = computed(() => Math.min(this.limit(), this.candidates().length), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleCount" }] : /* istanbul ignore next */ []));
    overflow = computed(() => {
        let skip = this.visibleCount();
        const groups = [];
        for (const group of this.data$()?.menu ?? []) {
            const remaining = group.items.slice(skip);
            skip = Math.max(0, skip - group.items.length);
            if (!remaining.length)
                continue;
            groups.push({
                id: group.id,
                items: remaining.map(item => ({
                    id: item.id,
                    label: item.name,
                    prependIcon: item.icon,
                    disabled: item.disabled,
                    danger: item.mood === 'danger',
                })),
            });
        }
        return groups;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "overflow" }] : /* istanbul ignore next */ []));
    constructor() {
        afterRenderEffect(onCleanup => {
            const frame = this.frame()?.nativeElement;
            const bar = this.bar()?.nativeElement;
            const rail = this.rail()?.nativeElement;
            const more = this.more()?.nativeElement;
            const slots = this.slots().map(slot => slot.nativeElement);
            const total = this.data$()?.menu.reduce((n, group) => n + group.items.length, 0) ?? 0;
            if (!frame || !bar || !rail || !more || typeof ResizeObserver === 'undefined')
                return;
            // Measure the real labels, including group separators. Reserve More only
            // when at least one action will actually move into it.
            const fit = () => {
                const style = getComputedStyle(rail);
                const available = frame.clientWidth - bar.getBoundingClientRect().width
                    + rail.getBoundingClientRect().width - parseFloat(style.paddingInlineStart)
                    - parseFloat(style.borderInlineStartWidth);
                const gap = parseFloat(style.columnGap);
                let width = 0;
                let count = 0;
                for (const slot of slots) {
                    width += slot.getBoundingClientRect().width + (count ? gap : 0);
                    if (width > available)
                        break;
                    count++;
                }
                if (count < total) {
                    width = more.getBoundingClientRect().width;
                    count = 0;
                    for (const slot of slots) {
                        width += gap + slot.getBoundingClientRect().width;
                        if (width > available)
                            break;
                        count++;
                    }
                }
                this.limit.set(count);
            };
            const observer = new ResizeObserver(fit);
            for (const node of [frame, bar, more, ...slots])
                observer.observe(node);
            onCleanup(() => observer.disconnect());
            fit();
        });
    }
    onAction(id) {
        const item = this.data$()?.menu.flatMap(group => group.items).find(command => command.id === id);
        if (item && !item.disabled)
            this.action.emit(id);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxActionBarComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "22.2.2", type: CxActionBarComponent, isStandalone: true, selector: "cx-action-bar", inputs: { data: "data" }, outputs: { deselectAll: "deselectAll", action: "action" }, viewQueries: [{ propertyName: "frame", first: true, predicate: ["frame"], descendants: true, isSignal: true }, { propertyName: "bar", first: true, predicate: ["bar"], descendants: true, isSignal: true }, { propertyName: "rail", first: true, predicate: ["rail"], descendants: true, isSignal: true }, { propertyName: "slots", predicate: ["slot"], descendants: true, isSignal: true }, { propertyName: "more", first: true, predicate: ["more"], descendants: true, isSignal: true }], ngImport: i0, template: "@if (data$(); as data) {\n  <div #frame class=\"cx-action-bar__frame\">\n    <div #bar class=\"cx-action-bar\" role=\"toolbar\" aria-label=\"Selection actions\">\n      <div class=\"cx-action-bar__info\">\n        <span class=\"cx-action-bar__count\" aria-live=\"polite\">{{ data.count }} selected</span>\n        <cx-button text=\"Deselect all\" variant=\"link\" size=\"small\" (pressed)=\"deselectAll.emit()\" />\n      </div>\n      <div #rail class=\"cx-action-bar__actions\">\n        @for (entry of candidates(); track entry.item.id) {\n          @let item = entry.item;\n          <div\n            #slot\n            class=\"cx-action-bar__slot\"\n            [class.cx-action-bar__slot--separated]=\"entry.startsGroup\"\n            [class.cx-action-bar__slot--hidden]=\"$index >= visibleCount()\"\n            [attr.inert]=\"$index >= visibleCount() ? '' : null\"\n          >\n            <cx-button\n              layout=\"stacked\"\n              [text]=\"item.name\"\n              [icon]=\"item.icon\"\n              [transparent]=\"true\"\n              [mood]=\"item.mood ?? 'default'\"\n              [disabled]=\"!!item.disabled\"\n              (pressed)=\"onAction(item.id)\"\n            />\n          </div>\n        } @empty {\n          <span class=\"cx-action-bar__empty\">No actions</span>\n        }\n        <div #more class=\"cx-action-bar__slot\"\n          [class.cx-action-bar__slot--hidden]=\"!overflow().length\"\n          [attr.inert]=\"!overflow().length ? '' : null\">\n          <cx-menu\n            [presentation]=\"{ kind: 'trigger' }\"\n            [groups]=\"overflow()\"\n            [disabled]=\"!overflow().length\"\n            ariaLabel=\"More actions\"\n            placement=\"top\"\n            align=\"end\"\n            (itemSelect)=\"onAction($event)\"\n          >\n            <cx-button cxMenuTrigger layout=\"stacked\" icon=\"menu-vertical\" text=\"More\"\n              ariaLabel=\"More actions\" [transparent]=\"true\" />\n          </cx-menu>\n        </div>\n      </div>\n    </div>\n  </div>\n}\n", styles: [":host{display:block}.cx-action-bar__frame{position:fixed;inset-inline:var(--space-sm);bottom:var(--space-xl);z-index:var(--z-index-detail);display:flex;justify-content:center;pointer-events:none}.cx-action-bar{display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm);border:var(--line-discreet);border-width:calc(3*var(--border-width));border-radius:var(--radius-md);background:var(--surface);box-shadow:var(--shadow-mid);pointer-events:auto;animation:cx-action-bar-enter var(--motion-fast) ease-out}.cx-action-bar__info{display:flex;flex-direction:column;align-items:flex-start;padding-inline:var(--space-sm);white-space:nowrap}.cx-action-bar__count{color:var(--ink);font-size:var(--font-size-body);font-weight:var(--font-weight-medium);line-height:var(--line-height-body)}.cx-action-bar__actions,.cx-action-bar__slot{display:flex;flex:none;align-items:center;gap:var(--space-xs)}.cx-action-bar__actions{position:relative;padding-inline-start:var(--space-sm);border-inline-start:var(--line)}.cx-action-bar__slot--separated{padding-inline-start:var(--space-sm);border-inline-start:var(--line)}.cx-action-bar__slot--hidden{position:absolute;inset-inline-end:0;visibility:hidden;width:max-content}.cx-action-bar__empty{color:var(--opacity-high);font-size:var(--font-size-body)}@keyframes cx-action-bar-enter{from{opacity:0;transform:translateY(var(--space-sm))}}@media(max-width: 480px){.cx-action-bar{flex-direction:column;gap:var(--space-xs)}.cx-action-bar__info{flex-direction:row;align-items:center;gap:var(--space-sm)}.cx-action-bar__actions{padding-inline-start:0;border-inline-start:none}}@media(prefers-reduced-motion: reduce){.cx-action-bar{animation:none}}"], dependencies: [{ kind: "component", type: CxButtonComponent, selector: "cx-button", inputs: ["text", "mood", "icon", "appendIcon", "shortcutParts", "href", "type", "size", "ariaLabel", "disabled", "variant", "layout", "transparent", "rounded", "loading"], outputs: ["pressed"] }, { kind: "component", type: CxMenuComponent, selector: "cx-menu", inputs: ["disabled", "presentation", "ariaLabel", "size", "heading", "items", "groups", "currentId", "shortcutsEnabled", "open", "align", "placement", "layout", "width"], outputs: ["openChange", "itemSelect", "currentIdChange"] }, { kind: "directive", type: CxMenuTriggerDirective, selector: "[cxMenuTrigger]" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxActionBarComponent, decorators: [{
            type: Component,
            args: [{ selector: 'cx-action-bar', imports: [CxButtonComponent, CxMenuComponent, CxMenuTriggerDirective], changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (data$(); as data) {\n  <div #frame class=\"cx-action-bar__frame\">\n    <div #bar class=\"cx-action-bar\" role=\"toolbar\" aria-label=\"Selection actions\">\n      <div class=\"cx-action-bar__info\">\n        <span class=\"cx-action-bar__count\" aria-live=\"polite\">{{ data.count }} selected</span>\n        <cx-button text=\"Deselect all\" variant=\"link\" size=\"small\" (pressed)=\"deselectAll.emit()\" />\n      </div>\n      <div #rail class=\"cx-action-bar__actions\">\n        @for (entry of candidates(); track entry.item.id) {\n          @let item = entry.item;\n          <div\n            #slot\n            class=\"cx-action-bar__slot\"\n            [class.cx-action-bar__slot--separated]=\"entry.startsGroup\"\n            [class.cx-action-bar__slot--hidden]=\"$index >= visibleCount()\"\n            [attr.inert]=\"$index >= visibleCount() ? '' : null\"\n          >\n            <cx-button\n              layout=\"stacked\"\n              [text]=\"item.name\"\n              [icon]=\"item.icon\"\n              [transparent]=\"true\"\n              [mood]=\"item.mood ?? 'default'\"\n              [disabled]=\"!!item.disabled\"\n              (pressed)=\"onAction(item.id)\"\n            />\n          </div>\n        } @empty {\n          <span class=\"cx-action-bar__empty\">No actions</span>\n        }\n        <div #more class=\"cx-action-bar__slot\"\n          [class.cx-action-bar__slot--hidden]=\"!overflow().length\"\n          [attr.inert]=\"!overflow().length ? '' : null\">\n          <cx-menu\n            [presentation]=\"{ kind: 'trigger' }\"\n            [groups]=\"overflow()\"\n            [disabled]=\"!overflow().length\"\n            ariaLabel=\"More actions\"\n            placement=\"top\"\n            align=\"end\"\n            (itemSelect)=\"onAction($event)\"\n          >\n            <cx-button cxMenuTrigger layout=\"stacked\" icon=\"menu-vertical\" text=\"More\"\n              ariaLabel=\"More actions\" [transparent]=\"true\" />\n          </cx-menu>\n        </div>\n      </div>\n    </div>\n  </div>\n}\n", styles: [":host{display:block}.cx-action-bar__frame{position:fixed;inset-inline:var(--space-sm);bottom:var(--space-xl);z-index:var(--z-index-detail);display:flex;justify-content:center;pointer-events:none}.cx-action-bar{display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm);border:var(--line-discreet);border-width:calc(3*var(--border-width));border-radius:var(--radius-md);background:var(--surface);box-shadow:var(--shadow-mid);pointer-events:auto;animation:cx-action-bar-enter var(--motion-fast) ease-out}.cx-action-bar__info{display:flex;flex-direction:column;align-items:flex-start;padding-inline:var(--space-sm);white-space:nowrap}.cx-action-bar__count{color:var(--ink);font-size:var(--font-size-body);font-weight:var(--font-weight-medium);line-height:var(--line-height-body)}.cx-action-bar__actions,.cx-action-bar__slot{display:flex;flex:none;align-items:center;gap:var(--space-xs)}.cx-action-bar__actions{position:relative;padding-inline-start:var(--space-sm);border-inline-start:var(--line)}.cx-action-bar__slot--separated{padding-inline-start:var(--space-sm);border-inline-start:var(--line)}.cx-action-bar__slot--hidden{position:absolute;inset-inline-end:0;visibility:hidden;width:max-content}.cx-action-bar__empty{color:var(--opacity-high);font-size:var(--font-size-body)}@keyframes cx-action-bar-enter{from{opacity:0;transform:translateY(var(--space-sm))}}@media(max-width: 480px){.cx-action-bar{flex-direction:column;gap:var(--space-xs)}.cx-action-bar__info{flex-direction:row;align-items:center;gap:var(--space-sm)}.cx-action-bar__actions{padding-inline-start:0;border-inline-start:none}}@media(prefers-reduced-motion: reduce){.cx-action-bar{animation:none}}"] }]
        }], ctorParameters: () => [], propDecorators: { data: [{
                type: Input
            }], deselectAll: [{
                type: Output
            }], action: [{
                type: Output
            }], frame: [{ type: i0.ViewChild, args: ['frame', { isSignal: true }] }], bar: [{ type: i0.ViewChild, args: ['bar', { isSignal: true }] }], rail: [{ type: i0.ViewChild, args: ['rail', { isSignal: true }] }], slots: [{ type: i0.ViewChildren, args: ['slot', { isSignal: true }] }], more: [{ type: i0.ViewChild, args: ['more', { isSignal: true }] }] } });
