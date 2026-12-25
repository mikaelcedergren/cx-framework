import { NgTemplateOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, contentChild, input, linkedSignal, } from "@angular/core";
import { CxGridComponent } from "../../primitives/layout/cx-grid/index.js";
import { CxMasonryComponent } from "../../primitives/layout/cx-masonry/index.js";
import { CxLightboxComponent, } from "../../primitives/overlay/cx-lightbox/index.js";
import { CxRevealDirective } from "../cx-reveal/index.js";
import * as i0 from "@angular/core";
export class CxImageGalleryComponent {
    images = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "images" }] : /* istanbul ignore next */ []));
    layout = input("grid", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "layout" }] : /* istanbul ignore next */ []));
    columns = input(3, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "columns" }] : /* istanbul ignore next */ []));
    columnsMobile = input(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "columnsMobile" }] : /* istanbul ignore next */ []));
    aspectRatio = input("natural", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "aspectRatio" }] : /* istanbul ignore next */ []));
    aspectRatioMobile = input(/* @ts-ignore */
    ...(ngDevMode ? [undefined, { debugName: "aspectRatioMobile" }] : /* istanbul ignore next */ []));
    radius = input("default", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "radius" }] : /* istanbul ignore next */ []));
    motion = input("none", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "motion" }] : /* istanbul ignore next */ []));
    ariaLabel = input("Image gallery", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ariaLabel" }] : /* istanbul ignore next */ []));
    previousAriaLabel = input("Previous image", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previousAriaLabel" }] : /* istanbul ignore next */ []));
    nextAriaLabel = input("Next image", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nextAriaLabel" }] : /* istanbul ignore next */ []));
    preview = contentChild("preview", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []));
    active = linkedSignal({ ...(ngDevMode ? { debugName: "active" } : /* istanbul ignore next */ {}), source: this.images, computation: () => null });
    order = ["lead", "follow", "last"];
    count = computed(() => Math.min(this.columns(), this.images().length), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "count" }] : /* istanbul ignore next */ []));
    mobileCount = computed(() => Math.min(this.columnsMobile(), this.images().length), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "mobileCount" }] : /* istanbul ignore next */ []));
    files = computed(() => this.images().map(({ src, alt, caption }) => {
        if (!src?.trim() || !alt?.trim())
            throw new Error("[cx-image-gallery] Each image needs a source and a description.");
        return {
            src,
            alt,
            caption,
            name: src.split(/[?#]/, 1)[0].split("/").pop() || alt,
            mimeType: "image/*",
        };
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "files" }] : /* istanbul ignore next */ []));
    open(event, index) {
        if (event.defaultPrevented ||
            event.ctrlKey ||
            event.shiftKey ||
            event.metaKey ||
            event.altKey ||
            event.button !== 0)
            return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        this.active.set(index);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxImageGalleryComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "22.2.2", type: CxImageGalleryComponent, isStandalone: true, selector: "cx-image-gallery", inputs: { images: { classPropertyName: "images", publicName: "images", isSignal: true, isRequired: true, transformFunction: null }, layout: { classPropertyName: "layout", publicName: "layout", isSignal: true, isRequired: false, transformFunction: null }, columns: { classPropertyName: "columns", publicName: "columns", isSignal: true, isRequired: false, transformFunction: null }, columnsMobile: { classPropertyName: "columnsMobile", publicName: "columnsMobile", isSignal: true, isRequired: false, transformFunction: null }, aspectRatio: { classPropertyName: "aspectRatio", publicName: "aspectRatio", isSignal: true, isRequired: false, transformFunction: null }, aspectRatioMobile: { classPropertyName: "aspectRatioMobile", publicName: "aspectRatioMobile", isSignal: true, isRequired: false, transformFunction: null }, radius: { classPropertyName: "radius", publicName: "radius", isSignal: true, isRequired: false, transformFunction: null }, motion: { classPropertyName: "motion", publicName: "motion", isSignal: true, isRequired: false, transformFunction: null }, ariaLabel: { classPropertyName: "ariaLabel", publicName: "ariaLabel", isSignal: true, isRequired: false, transformFunction: null }, previousAriaLabel: { classPropertyName: "previousAriaLabel", publicName: "previousAriaLabel", isSignal: true, isRequired: false, transformFunction: null }, nextAriaLabel: { classPropertyName: "nextAriaLabel", publicName: "nextAriaLabel", isSignal: true, isRequired: false, transformFunction: null } }, queries: [{ propertyName: "preview", first: true, predicate: ["preview"], descendants: true, isSignal: true }], ngImport: i0, template: "@if (images().length) {\n  @if (layout() === \"masonry\") {\n    <cx-masonry [columns]=\"count()\" [columnsMobile]=\"mobileCount()\" gap=\"lg\">\n      <ng-container *ngTemplateOutlet=\"items\" />\n    </cx-masonry>\n  } @else {\n    <cx-grid\n      [gapMobile]=\"mobileCount() > 1 ? 'md' : 'lg'\"\n      [columns]=\"count()\"\n      [columnsMobile]=\"mobileCount()\"\n      gap=\"lg\"\n    >\n      <ng-container *ngTemplateOutlet=\"items\" />\n    </cx-grid>\n  }\n  <cx-lightbox\n    [files]=\"files()\"\n    [index]=\"active() ?? 0\"\n    [open]=\"active() !== null\"\n    (indexChange)=\"active.set($event)\"\n    (openChange)=\"!$event && active.set(null)\"\n    [ariaLabel]=\"ariaLabel()\"\n    [previousAriaLabel]=\"previousAriaLabel()\"\n    [nextAriaLabel]=\"nextAriaLabel()\"\n  />\n}\n\n<ng-template #items>\n  @for (image of images(); track image.src; let i = $index) {\n    <figure>\n      <a\n        [href]=\"image.src\"\n        [attr.aria-label]=\"image.ariaLabel || image.alt\"\n        [class.large]=\"radius() === 'large'\"\n        (click)=\"open($event, i)\"\n        [cxReveal]=\"motion()\"\n        [cxRevealOrder]=\"order[i % order.length]!\"\n      >\n        @if (preview(); as custom) {\n          <ng-container\n            *ngTemplateOutlet=\"custom; context: { $implicit: image }\"\n          />\n        } @else {\n          <img\n            [attr.data-aspect]=\"aspectRatio()\"\n            [attr.data-mobile-aspect]=\"aspectRatioMobile()\"\n            [attr.width]=\"image.width\"\n            [attr.height]=\"image.height\"\n            [attr.loading]=\"image.loading ?? 'lazy'\"\n            decoding=\"async\"\n            [attr.sizes]=\"image.sizes\"\n            [attr.srcset]=\"image.srcset\"\n            [src]=\"image.preview || image.src\"\n            [alt]=\"image.alt\"\n          />\n        }\n      </a>\n      @if (image.caption || image.detail) {\n        <figcaption class=\"cx-text-muted\">\n          @if (image.caption && image.detail) {\n            <strong>{{ image.caption }}</strong>\n          } @else {\n            {{ image.caption }}\n          }\n          {{ image.detail }}\n        </figcaption>\n      }\n    </figure>\n  }\n</ng-template>\n", styles: [":host{display:block;min-inline-size:0}:host:empty{display:none}figure{margin:0;min-inline-size:0}a{display:block;overflow:clip;border-radius:var(--radius-media-lg);cursor:zoom-in}a.large{border-radius:var(--radius-xl)}a:focus-visible{outline:var(--outline-tab);outline-offset:var(--outline-tab-offset)}img{display:block;inline-size:100%;block-size:auto;object-fit:cover}img[data-aspect=natural]{aspect-ratio:auto}img[data-aspect=landscape]{aspect-ratio:5 / 4}img[data-aspect=wide]{aspect-ratio:3 / 2}img[data-aspect=square]{aspect-ratio:1}@media(max-width: 720px){img[data-mobile-aspect=natural]{aspect-ratio:auto}img[data-mobile-aspect=landscape]{aspect-ratio:5 / 4}img[data-mobile-aspect=wide]{aspect-ratio:3 / 2}img[data-mobile-aspect=square]{aspect-ratio:1}}figcaption{margin-block-start:var(--space-sm);font-size:var(--font-size-body-sm);overflow-wrap:anywhere}figcaption strong{display:block;font-size:var(--font-size-title-2);font-weight:var(--font-weight-medium);color:var(--ink);margin-block-end:var(--space-sm)}figcaption:has(strong){margin-block-start:var(--space-md);font-size:var(--font-size-body)}"], dependencies: [{ kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "component", type: CxGridComponent, selector: "cx-grid", inputs: ["columns", "columnsMobile", "gap", "gapMobile", "columnGap", "rowGap", "align"] }, { kind: "component", type: CxMasonryComponent, selector: "cx-masonry", inputs: ["columns", "columnsMobile", "gap"] }, { kind: "component", type: CxLightboxComponent, selector: "cx-lightbox", inputs: ["files", "index", "open", "ariaLabel", "previousAriaLabel", "nextAriaLabel"], outputs: ["indexChange", "openChange", "download"] }, { kind: "directive", type: CxRevealDirective, selector: "[cxReveal]", inputs: ["cxReveal", "cxRevealOrder"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxImageGalleryComponent, decorators: [{
            type: Component,
            args: [{ selector: "cx-image-gallery", imports: [
                        NgTemplateOutlet,
                        CxGridComponent,
                        CxMasonryComponent,
                        CxLightboxComponent,
                        CxRevealDirective,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (images().length) {\n  @if (layout() === \"masonry\") {\n    <cx-masonry [columns]=\"count()\" [columnsMobile]=\"mobileCount()\" gap=\"lg\">\n      <ng-container *ngTemplateOutlet=\"items\" />\n    </cx-masonry>\n  } @else {\n    <cx-grid\n      [gapMobile]=\"mobileCount() > 1 ? 'md' : 'lg'\"\n      [columns]=\"count()\"\n      [columnsMobile]=\"mobileCount()\"\n      gap=\"lg\"\n    >\n      <ng-container *ngTemplateOutlet=\"items\" />\n    </cx-grid>\n  }\n  <cx-lightbox\n    [files]=\"files()\"\n    [index]=\"active() ?? 0\"\n    [open]=\"active() !== null\"\n    (indexChange)=\"active.set($event)\"\n    (openChange)=\"!$event && active.set(null)\"\n    [ariaLabel]=\"ariaLabel()\"\n    [previousAriaLabel]=\"previousAriaLabel()\"\n    [nextAriaLabel]=\"nextAriaLabel()\"\n  />\n}\n\n<ng-template #items>\n  @for (image of images(); track image.src; let i = $index) {\n    <figure>\n      <a\n        [href]=\"image.src\"\n        [attr.aria-label]=\"image.ariaLabel || image.alt\"\n        [class.large]=\"radius() === 'large'\"\n        (click)=\"open($event, i)\"\n        [cxReveal]=\"motion()\"\n        [cxRevealOrder]=\"order[i % order.length]!\"\n      >\n        @if (preview(); as custom) {\n          <ng-container\n            *ngTemplateOutlet=\"custom; context: { $implicit: image }\"\n          />\n        } @else {\n          <img\n            [attr.data-aspect]=\"aspectRatio()\"\n            [attr.data-mobile-aspect]=\"aspectRatioMobile()\"\n            [attr.width]=\"image.width\"\n            [attr.height]=\"image.height\"\n            [attr.loading]=\"image.loading ?? 'lazy'\"\n            decoding=\"async\"\n            [attr.sizes]=\"image.sizes\"\n            [attr.srcset]=\"image.srcset\"\n            [src]=\"image.preview || image.src\"\n            [alt]=\"image.alt\"\n          />\n        }\n      </a>\n      @if (image.caption || image.detail) {\n        <figcaption class=\"cx-text-muted\">\n          @if (image.caption && image.detail) {\n            <strong>{{ image.caption }}</strong>\n          } @else {\n            {{ image.caption }}\n          }\n          {{ image.detail }}\n        </figcaption>\n      }\n    </figure>\n  }\n</ng-template>\n", styles: [":host{display:block;min-inline-size:0}:host:empty{display:none}figure{margin:0;min-inline-size:0}a{display:block;overflow:clip;border-radius:var(--radius-media-lg);cursor:zoom-in}a.large{border-radius:var(--radius-xl)}a:focus-visible{outline:var(--outline-tab);outline-offset:var(--outline-tab-offset)}img{display:block;inline-size:100%;block-size:auto;object-fit:cover}img[data-aspect=natural]{aspect-ratio:auto}img[data-aspect=landscape]{aspect-ratio:5 / 4}img[data-aspect=wide]{aspect-ratio:3 / 2}img[data-aspect=square]{aspect-ratio:1}@media(max-width: 720px){img[data-mobile-aspect=natural]{aspect-ratio:auto}img[data-mobile-aspect=landscape]{aspect-ratio:5 / 4}img[data-mobile-aspect=wide]{aspect-ratio:3 / 2}img[data-mobile-aspect=square]{aspect-ratio:1}}figcaption{margin-block-start:var(--space-sm);font-size:var(--font-size-body-sm);overflow-wrap:anywhere}figcaption strong{display:block;font-size:var(--font-size-title-2);font-weight:var(--font-weight-medium);color:var(--ink);margin-block-end:var(--space-sm)}figcaption:has(strong){margin-block-start:var(--space-md);font-size:var(--font-size-body)}"] }]
        }], propDecorators: { images: [{ type: i0.Input, args: [{ isSignal: true, alias: "images", required: true }] }], layout: [{ type: i0.Input, args: [{ isSignal: true, alias: "layout", required: false }] }], columns: [{ type: i0.Input, args: [{ isSignal: true, alias: "columns", required: false }] }], columnsMobile: [{ type: i0.Input, args: [{ isSignal: true, alias: "columnsMobile", required: false }] }], aspectRatio: [{ type: i0.Input, args: [{ isSignal: true, alias: "aspectRatio", required: false }] }], aspectRatioMobile: [{ type: i0.Input, args: [{ isSignal: true, alias: "aspectRatioMobile", required: false }] }], radius: [{ type: i0.Input, args: [{ isSignal: true, alias: "radius", required: false }] }], motion: [{ type: i0.Input, args: [{ isSignal: true, alias: "motion", required: false }] }], ariaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "ariaLabel", required: false }] }], previousAriaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "previousAriaLabel", required: false }] }], nextAriaLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "nextAriaLabel", required: false }] }], preview: [{ type: i0.ContentChild, args: ["preview", { isSignal: true }] }] } });
