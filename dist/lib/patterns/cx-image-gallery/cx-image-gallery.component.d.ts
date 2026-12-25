import { TemplateRef } from "@angular/core";
import { type CxLightboxFile } from "../../primitives/overlay/cx-lightbox";
import * as i0 from "@angular/core";
export type CxGalleryAspect = "natural" | "landscape" | "wide" | "square";
export interface CxGalleryImage {
    /** Full-size image URL. The preview may use a smaller source. */
    src: string;
    alt: string;
    preview?: string;
    srcset?: string;
    sizes?: string;
    width?: number;
    height?: number;
    loading?: "lazy" | "eager";
    caption?: string;
    detail?: string;
    ariaLabel?: string;
}
export declare class CxImageGalleryComponent {
    readonly images: import("@angular/core").InputSignal<readonly CxGalleryImage[]>;
    readonly layout: import("@angular/core").InputSignal<"grid" | "masonry">;
    readonly columns: import("@angular/core").InputSignal<number>;
    readonly columnsMobile: import("@angular/core").InputSignal<number>;
    readonly aspectRatio: import("@angular/core").InputSignal<CxGalleryAspect>;
    readonly aspectRatioMobile: import("@angular/core").InputSignal<CxGalleryAspect | undefined>;
    readonly radius: import("@angular/core").InputSignal<"default" | "large">;
    readonly motion: import("@angular/core").InputSignal<"none" | "settle">;
    readonly ariaLabel: import("@angular/core").InputSignal<string>;
    readonly previousAriaLabel: import("@angular/core").InputSignal<string>;
    readonly nextAriaLabel: import("@angular/core").InputSignal<string>;
    protected readonly preview: import("@angular/core").Signal<TemplateRef<{
        $implicit: CxGalleryImage;
    }> | undefined>;
    protected readonly active: import("@angular/core").WritableSignal<number | null>;
    protected readonly order: readonly ["lead", "follow", "last"];
    protected readonly count: import("@angular/core").Signal<number>;
    protected readonly mobileCount: import("@angular/core").Signal<number>;
    protected readonly files: import("@angular/core").Signal<CxLightboxFile[]>;
    protected open(event: MouseEvent, index: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CxImageGalleryComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CxImageGalleryComponent, "cx-image-gallery", never, { "images": { "alias": "images"; "required": true; "isSignal": true; }; "layout": { "alias": "layout"; "required": false; "isSignal": true; }; "columns": { "alias": "columns"; "required": false; "isSignal": true; }; "columnsMobile": { "alias": "columnsMobile"; "required": false; "isSignal": true; }; "aspectRatio": { "alias": "aspectRatio"; "required": false; "isSignal": true; }; "aspectRatioMobile": { "alias": "aspectRatioMobile"; "required": false; "isSignal": true; }; "radius": { "alias": "radius"; "required": false; "isSignal": true; }; "motion": { "alias": "motion"; "required": false; "isSignal": true; }; "ariaLabel": { "alias": "ariaLabel"; "required": false; "isSignal": true; }; "previousAriaLabel": { "alias": "previousAriaLabel"; "required": false; "isSignal": true; }; "nextAriaLabel": { "alias": "nextAriaLabel"; "required": false; "isSignal": true; }; }, {}, ["preview"], never, true, never>;
}
//# sourceMappingURL=cx-image-gallery.component.d.ts.map