import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, EventEmitter, HostListener, Input, Output, afterEveryRender, afterNextRender, inject, signal, viewChild, } from '@angular/core';
import { CxButtonComponent } from '../../actions/cx-button/index.js';
import { eventMatchesShortcut } from '../../actions/shared/shortcuts.js';
import { measureCxPointedSurface } from '../floating-surface.js';
import { observeOverlayZoom, overlayZoom } from '../overlay-zoom.js';
import { CxHostVisibilityObserver, isHostVisible } from '../../shared/host-visibility.js';
import { CxOverlayStateService } from '../overlay-state.js';
import * as i0 from "@angular/core";
let cxContextDialogId = 0;
export class CxContextDialogComponent {
    host = inject(ElementRef);
    overlayState = inject(CxOverlayStateService);
    instanceId = ++cxContextDialogId;
    overlayHandle;
    destroying = false;
    surface = viewChild('surface', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "surface" }] : /* istanbul ignore next */ []));
    arrow = viewChild('arrow', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "arrow" }] : /* istanbul ignore next */ []));
    reposition;
    side = signal(undefined, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "side" }] : /* istanbul ignore next */ []));
    get anchored() {
        return this.placement !== 'inline';
    }
    get resolvedSide() {
        return this.anchored ? this.side() : this.align === 'topLeft' ? 'top' : 'bottom';
    }
    constructor() {
        const destroyRef = inject(DestroyRef);
        const doc = this.host.nativeElement.ownerDocument;
        // Handle shortcuts before an inner select consumes Enter. Its open list owns
        // input while it is the topmost overlay.
        doc.addEventListener('keydown', this.onShortcut, true);
        doc.addEventListener('pointerdown', this.onOutsidePress, true);
        destroyRef.onDestroy(() => {
            doc.removeEventListener('keydown', this.onShortcut, true);
            doc.removeEventListener('pointerdown', this.onOutsidePress, true);
        });
        afterNextRender(() => {
            if (this.anchored && this.overlayHandle)
                this.attachToInvoker(this.overlayHandle, destroyRef);
            // A later resize may change sides. Play the entrance only on open.
            const surface = this.surfaceElement();
            if (surface && this.resolvedSide)
                surface.dataset['entry'] = this.resolvedSide;
        });
        // A responsive toolbar can move an invoker without changing its size.
        afterEveryRender(() => this.reposition?.());
        this.overlayHandle = this.overlayState.capture({
            kind: 'transient',
            restoreFocus: true,
            surface: () => this.surfaceElement(),
            isActive: () => this.destroying || isHostVisible(this.surfaceElement()),
            onEscape: () => {
                if (this.hasCancelAction) {
                    this.onCancel();
                }
            },
        });
    }
    ngOnDestroy() {
        this.destroying = true;
        this.reposition = undefined;
        this.prepareFocusRestoration();
        this.overlayState.release(this.overlayHandle);
        this.overlayHandle = undefined;
    }
    heading = 'Confirm action';
    description = 'Review this before continuing.';
    confirmText = 'Confirm';
    cancelText = 'Cancel';
    mood = 'primary';
    align = 'bottomLeft';
    dismissible = false;
    placement = 'inline';
    confirmDisabled = false;
    confirm = new EventEmitter();
    cancel = new EventEmitter();
    headingId = `cx-context-dialog-heading-${this.instanceId}`;
    descriptionId = `cx-context-dialog-description-${this.instanceId}`;
    get hasHeading() {
        return this.heading.trim().length > 0;
    }
    get hasDescription() {
        return this.description.trim().length > 0;
    }
    get hasConfirmAction() {
        return this.confirmText.trim().length > 0;
    }
    get hasCancelAction() {
        return this.cancelText.trim().length > 0;
    }
    get hasActions() {
        return this.hasConfirmAction || this.hasCancelAction;
    }
    get actionOnlyAccessibleName() {
        if (this.hasHeading || this.hasDescription) {
            return null;
        }
        return this.meaningfulConfirmText || this.meaningfulCancelText || null;
    }
    onCancel() {
        this.cancel.emit();
    }
    onConfirm() {
        if (!this.confirmDisabled)
            this.confirm.emit();
    }
    get meaningfulConfirmText() {
        const text = this.confirmText.trim();
        return text.toLocaleLowerCase() === 'confirm' ? '' : text;
    }
    get meaningfulCancelText() {
        const text = this.cancelText.trim();
        return text.toLocaleLowerCase() === 'cancel' ? '' : text;
    }
    surfaceElement() {
        return this.surface()?.nativeElement;
    }
    attachToInvoker(handle, destroyRef) {
        const anchor = this.overlayState.activationAnchor(handle);
        const surface = this.surfaceElement();
        const arrow = this.arrow()?.nativeElement;
        if (!anchor || !surface || !arrow) {
            this.onCancel();
            return;
        }
        const doc = anchor.ownerDocument;
        this.overlayState.assignOwner(handle, anchor);
        doc.body.appendChild(surface);
        let zoom = 1;
        const position = () => {
            if (this.destroying)
                return;
            const rect = anchor.getBoundingClientRect();
            const width = doc.documentElement.clientWidth;
            const height = doc.documentElement.clientHeight;
            if (!isHostVisible(anchor) || anchor.closest('[inert]') || rect.bottom <= 0 || rect.top >= height ||
                rect.right <= 0 || rect.left >= width) {
                this.onCancel();
                return;
            }
            const size = surface.getBoundingClientRect();
            const { side, left, top, arrow: offset } = measureCxPointedSurface({
                triggerRect: rect,
                viewportWidth: width,
                viewportHeight: height,
                width: size.width,
                estimatedHeight: size.height,
                preferred: this.placement === 'auto' || this.placement === 'inline' ? undefined : this.placement,
            });
            this.side.set(side);
            surface.style.left = `${left / zoom}px`;
            surface.style.top = `${top / zoom}px`;
            const horizontal = side === 'right' || side === 'left';
            arrow.style.left = horizontal ? '' : `${offset / zoom - surface.clientLeft}px`;
            arrow.style.top = horizontal ? `${offset / zoom - surface.clientTop}px` : '';
        };
        const syncZoom = () => {
            zoom = overlayZoom(anchor);
            surface.style.zoom = String(zoom / overlayZoom(doc.body));
            surface.style.maxHeight = `calc(100dvh / ${zoom} - var(--space-xl))`;
            surface.style.maxWidth = `calc(100vw / ${zoom} - var(--space-xl))`;
            position();
        };
        const visibility = new CxHostVisibilityObserver(this.host.nativeElement, visible => {
            if (!visible)
                this.onCancel();
        });
        visibility.start();
        this.reposition = position;
        const stopZoom = observeOverlayZoom(anchor, syncZoom);
        const observer = new ResizeObserver(position);
        observer.observe(anchor);
        observer.observe(surface);
        doc.addEventListener('scroll', position, true);
        window.addEventListener('resize', position);
        destroyRef.onDestroy(() => {
            visibility.stop();
            stopZoom();
            observer.disconnect();
            doc.removeEventListener('scroll', position, true);
            window.removeEventListener('resize', position);
            surface.remove();
        });
        syncZoom();
        surface.focus({ preventScroll: true });
    }
    prepareFocusRestoration() {
        const ownerDocument = this.host.nativeElement.ownerDocument;
        const activeElement = ownerDocument.activeElement;
        const surface = this.surfaceElement();
        if (!this.overlayHandle) {
            return;
        }
        this.overlayHandle.restoreFocus = activeElement === ownerDocument.body
            || activeElement === ownerDocument.documentElement
            || (activeElement instanceof HTMLElement && !!surface && surface.contains(activeElement));
    }
    get shortcutAria() {
        const keys = [];
        if (this.hasCancelAction)
            keys.push('Escape');
        if (this.hasConfirmAction && !this.confirmDisabled)
            keys.push('Alt+Enter');
        return keys.join(' ') || null;
    }
    onShortcut = (event) => {
        if (event.isComposing || event.defaultPrevented || !eventMatchesShortcut(['Alt', 'Enter'], event)
            || !this.hasConfirmAction || !this.overlayState.isTopmost(this.overlayHandle))
            return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat)
            this.onConfirm();
    };
    onOutsidePress = (event) => {
        // Check before nested pickers close and release their own overlay.
        if (!this.anchored || !this.dismissible || !this.overlayState.isTopmost(this.overlayHandle))
            return;
        if (event.target instanceof Node && !this.surfaceElement()?.contains(event.target))
            this.onCancel();
    };
    onDocumentClick(event) {
        if (this.anchored || !this.dismissible || !isHostVisible(this.host.nativeElement)) {
            return;
        }
        const target = event.target;
        if (target instanceof Node && this.host.nativeElement.contains(target)) {
            return;
        }
        this.onCancel();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxContextDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "22.2.2", type: CxContextDialogComponent, isStandalone: true, selector: "cx-context-dialog", inputs: { heading: "heading", description: "description", confirmText: "confirmText", cancelText: "cancelText", mood: "mood", align: "align", dismissible: "dismissible", placement: "placement", confirmDisabled: "confirmDisabled" }, outputs: { confirm: "confirm", cancel: "cancel" }, host: { listeners: { "document:click": "onDocumentClick($event)" }, properties: { "class.cx-context-dialog-host--anchored": "anchored" } }, viewQueries: [{ propertyName: "surface", first: true, predicate: ["surface"], descendants: true, isSignal: true }, { propertyName: "arrow", first: true, predicate: ["arrow"], descendants: true, isSignal: true }], ngImport: i0, template: "<section\n  #surface\n  class=\"cx-context-dialog\"\n  [class.cx-context-dialog--anchored]=\"anchored\"\n  [attr.data-placement]=\"resolvedSide\"\n  role=\"dialog\"\n  aria-modal=\"false\"\n  [attr.aria-keyshortcuts]=\"shortcutAria\"\n  [attr.aria-labelledby]=\"hasHeading ? headingId : hasDescription ? descriptionId : null\"\n  [attr.aria-describedby]=\"hasHeading && hasDescription ? descriptionId : null\"\n  [attr.aria-label]=\"actionOnlyAccessibleName\"\n  tabindex=\"-1\"\n>\n  <span #arrow class=\"cx-context-dialog__arrow\" aria-hidden=\"true\"></span>\n  <div class=\"cx-context-dialog__content\">\n    @if (hasHeading) {\n      <div class=\"cx-context-dialog__heading\" [id]=\"headingId\">{{ heading }}</div>\n    }\n    @if (hasDescription) {\n      <p class=\"cx-context-dialog__message\" [id]=\"descriptionId\">{{ description }}</p>\n    }\n    <ng-content select=\"[body]\" />\n  </div>\n  @if (hasActions) {\n    <footer class=\"cx-context-dialog__actions\">\n      @if (hasCancelAction) {\n        <cx-button class=\"cx-context-dialog__cancel\" [text]=\"cancelText\" mood=\"default\" (pressed)=\"onCancel()\" />\n      }\n      @if (hasConfirmAction) {\n        <cx-button [text]=\"confirmText\" [mood]=\"mood\" [disabled]=\"confirmDisabled\" (pressed)=\"onConfirm()\" />\n      }\n    </footer>\n  }\n</section>\n", styles: [":host{display:inline-flex;width:auto}.cx-context-dialog{position:relative;display:flex;width:min(var(--controller-size)*10,100vw - var(--space-xl));flex-direction:column;box-sizing:border-box;gap:var(--surface-separation);padding:var(--surface-separation);border:var(--floating-surface-border);border-radius:var(--radius-lg);background:var(--surface-alt);color:var(--ink);box-shadow:var(--shadow-mid);outline:none}:host(.cx-context-dialog-host--anchored),.cx-context-dialog--anchored{position:fixed}.cx-context-dialog__content,.cx-context-dialog__actions{position:relative;min-width:0;padding:var(--space-sm);border-radius:calc(var(--radius-lg) - var(--surface-separation));background:var(--surface)}.cx-context-dialog__content{display:grid;min-height:0;gap:var(--space-sm);overflow-y:auto;overflow-wrap:anywhere}.cx-context-dialog__content:empty{display:none}.cx-context-dialog__arrow{position:absolute;left:50%;width:calc(var(--space-md) - var(--space-xs));height:calc(var(--space-md) - var(--space-xs));border:var(--floating-surface-border);background:var(--surface-alt)}.cx-context-dialog[data-placement=bottom] .cx-context-dialog__arrow{top:0;transform:translate(-50%, -50%) rotate(45deg);border-right:0;border-bottom:0}.cx-context-dialog[data-placement=top] .cx-context-dialog__arrow{bottom:0;transform:translate(-50%, 50%) rotate(45deg);border-top:0;border-left:0}.cx-context-dialog[data-placement=left] .cx-context-dialog__arrow{left:100%;transform:translate(-50%, -50%) rotate(45deg);border-left:0;border-bottom:0}.cx-context-dialog[data-placement=right] .cx-context-dialog__arrow{left:0;transform:translate(-50%, -50%) rotate(45deg);border-top:0;border-right:0}@media(prefers-reduced-motion: no-preference){.cx-context-dialog[data-entry=top]{animation:cx-context-enter-top var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-top{from{opacity:0;translate:0 calc(-1*var(--space-xs))}}.cx-context-dialog[data-entry=right]{animation:cx-context-enter-right var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-right{from{opacity:0;translate:var(--space-xs) 0}}.cx-context-dialog[data-entry=bottom]{animation:cx-context-enter-bottom var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-bottom{from{opacity:0;translate:0 var(--space-xs)}}.cx-context-dialog[data-entry=left]{animation:cx-context-enter-left var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-left{from{opacity:0;translate:calc(-1*var(--space-xs)) 0}}}.cx-context-dialog__heading{color:var(--ink);font-size:var(--font-size-body);font-weight:var(--font-weight-medium);line-height:var(--line-height-tight)}.cx-context-dialog__message{margin:0;color:var(--opacity-high);font-size:var(--font-size-body);font-weight:var(--font-weight-regular);line-height:var(--line-height-body)}.cx-context-dialog__cancel{margin-inline-end:auto}.cx-context-dialog__actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--space-sm);flex-shrink:0}"], dependencies: [{ kind: "component", type: CxButtonComponent, selector: "cx-button", inputs: ["text", "mood", "icon", "appendIcon", "shortcutParts", "href", "type", "size", "ariaLabel", "disabled", "variant", "layout", "transparent", "rounded", "loading"], outputs: ["pressed"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxContextDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'cx-context-dialog', imports: [CxButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, host: { '[class.cx-context-dialog-host--anchored]': 'anchored' }, template: "<section\n  #surface\n  class=\"cx-context-dialog\"\n  [class.cx-context-dialog--anchored]=\"anchored\"\n  [attr.data-placement]=\"resolvedSide\"\n  role=\"dialog\"\n  aria-modal=\"false\"\n  [attr.aria-keyshortcuts]=\"shortcutAria\"\n  [attr.aria-labelledby]=\"hasHeading ? headingId : hasDescription ? descriptionId : null\"\n  [attr.aria-describedby]=\"hasHeading && hasDescription ? descriptionId : null\"\n  [attr.aria-label]=\"actionOnlyAccessibleName\"\n  tabindex=\"-1\"\n>\n  <span #arrow class=\"cx-context-dialog__arrow\" aria-hidden=\"true\"></span>\n  <div class=\"cx-context-dialog__content\">\n    @if (hasHeading) {\n      <div class=\"cx-context-dialog__heading\" [id]=\"headingId\">{{ heading }}</div>\n    }\n    @if (hasDescription) {\n      <p class=\"cx-context-dialog__message\" [id]=\"descriptionId\">{{ description }}</p>\n    }\n    <ng-content select=\"[body]\" />\n  </div>\n  @if (hasActions) {\n    <footer class=\"cx-context-dialog__actions\">\n      @if (hasCancelAction) {\n        <cx-button class=\"cx-context-dialog__cancel\" [text]=\"cancelText\" mood=\"default\" (pressed)=\"onCancel()\" />\n      }\n      @if (hasConfirmAction) {\n        <cx-button [text]=\"confirmText\" [mood]=\"mood\" [disabled]=\"confirmDisabled\" (pressed)=\"onConfirm()\" />\n      }\n    </footer>\n  }\n</section>\n", styles: [":host{display:inline-flex;width:auto}.cx-context-dialog{position:relative;display:flex;width:min(var(--controller-size)*10,100vw - var(--space-xl));flex-direction:column;box-sizing:border-box;gap:var(--surface-separation);padding:var(--surface-separation);border:var(--floating-surface-border);border-radius:var(--radius-lg);background:var(--surface-alt);color:var(--ink);box-shadow:var(--shadow-mid);outline:none}:host(.cx-context-dialog-host--anchored),.cx-context-dialog--anchored{position:fixed}.cx-context-dialog__content,.cx-context-dialog__actions{position:relative;min-width:0;padding:var(--space-sm);border-radius:calc(var(--radius-lg) - var(--surface-separation));background:var(--surface)}.cx-context-dialog__content{display:grid;min-height:0;gap:var(--space-sm);overflow-y:auto;overflow-wrap:anywhere}.cx-context-dialog__content:empty{display:none}.cx-context-dialog__arrow{position:absolute;left:50%;width:calc(var(--space-md) - var(--space-xs));height:calc(var(--space-md) - var(--space-xs));border:var(--floating-surface-border);background:var(--surface-alt)}.cx-context-dialog[data-placement=bottom] .cx-context-dialog__arrow{top:0;transform:translate(-50%, -50%) rotate(45deg);border-right:0;border-bottom:0}.cx-context-dialog[data-placement=top] .cx-context-dialog__arrow{bottom:0;transform:translate(-50%, 50%) rotate(45deg);border-top:0;border-left:0}.cx-context-dialog[data-placement=left] .cx-context-dialog__arrow{left:100%;transform:translate(-50%, -50%) rotate(45deg);border-left:0;border-bottom:0}.cx-context-dialog[data-placement=right] .cx-context-dialog__arrow{left:0;transform:translate(-50%, -50%) rotate(45deg);border-top:0;border-right:0}@media(prefers-reduced-motion: no-preference){.cx-context-dialog[data-entry=top]{animation:cx-context-enter-top var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-top{from{opacity:0;translate:0 calc(-1*var(--space-xs))}}.cx-context-dialog[data-entry=right]{animation:cx-context-enter-right var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-right{from{opacity:0;translate:var(--space-xs) 0}}.cx-context-dialog[data-entry=bottom]{animation:cx-context-enter-bottom var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-bottom{from{opacity:0;translate:0 var(--space-xs)}}.cx-context-dialog[data-entry=left]{animation:cx-context-enter-left var(--motion-fast) var(--ease-out)}@keyframes cx-context-enter-left{from{opacity:0;translate:calc(-1*var(--space-xs)) 0}}}.cx-context-dialog__heading{color:var(--ink);font-size:var(--font-size-body);font-weight:var(--font-weight-medium);line-height:var(--line-height-tight)}.cx-context-dialog__message{margin:0;color:var(--opacity-high);font-size:var(--font-size-body);font-weight:var(--font-weight-regular);line-height:var(--line-height-body)}.cx-context-dialog__cancel{margin-inline-end:auto}.cx-context-dialog__actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--space-sm);flex-shrink:0}"] }]
        }], ctorParameters: () => [], propDecorators: { surface: [{ type: i0.ViewChild, args: ['surface', { isSignal: true }] }], arrow: [{ type: i0.ViewChild, args: ['arrow', { isSignal: true }] }], heading: [{
                type: Input
            }], description: [{
                type: Input
            }], confirmText: [{
                type: Input
            }], cancelText: [{
                type: Input
            }], mood: [{
                type: Input
            }], align: [{
                type: Input
            }], dismissible: [{
                type: Input
            }], placement: [{
                type: Input
            }], confirmDisabled: [{
                type: Input
            }], confirm: [{
                type: Output
            }], cancel: [{
                type: Output
            }], onDocumentClick: [{
                type: HostListener,
                args: ['document:click', ['$event']]
            }] } });
