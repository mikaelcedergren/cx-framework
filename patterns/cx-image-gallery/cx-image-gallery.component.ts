import { NgTemplateOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  input,
  linkedSignal,
} from "@angular/core";
import { CxGridComponent } from "../../primitives/layout/cx-grid";
import { CxMasonryComponent } from "../../primitives/layout/cx-masonry";
import {
  CxLightboxComponent,
  type CxLightboxFile,
} from "../../primitives/overlay/cx-lightbox";
import { CxRevealDirective } from "../cx-reveal";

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

@Component({
  selector: "cx-image-gallery",
  imports: [
    NgTemplateOutlet,
    CxGridComponent,
    CxMasonryComponent,
    CxLightboxComponent,
    CxRevealDirective,
  ],
  templateUrl: "./cx-image-gallery.component.html",
  styleUrl: "./cx-image-gallery.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CxImageGalleryComponent {
  readonly images = input.required<readonly CxGalleryImage[]>();
  readonly layout = input<"grid" | "masonry">("grid");
  readonly columns = input(3);
  readonly columnsMobile = input(1);
  readonly aspectRatio = input<CxGalleryAspect>("natural");
  readonly aspectRatioMobile = input<CxGalleryAspect>();
  readonly radius = input<"default" | "large">("default");
  readonly motion = input<"none" | "settle">("none");
  readonly ariaLabel = input("Image gallery");
  readonly previousAriaLabel = input("Previous image");
  readonly nextAriaLabel = input("Next image");

  protected readonly preview =
    contentChild<TemplateRef<{ $implicit: CxGalleryImage }>>("preview");
  protected readonly active = linkedSignal<
    readonly CxGalleryImage[],
    number | null
  >({ source: this.images, computation: () => null });
  protected readonly order = ["lead", "follow", "last"] as const;
  protected readonly count = computed(() =>
    Math.min(this.columns(), this.images().length),
  );
  protected readonly mobileCount = computed(() =>
    Math.min(this.columnsMobile(), this.images().length),
  );
  protected readonly files = computed<CxLightboxFile[]>(() =>
    this.images().map(({ src, alt, caption }) => {
      if (!src?.trim() || !alt?.trim())
        throw new Error(
          "[cx-image-gallery] Each image needs a source and a description.",
        );
      return {
        src,
        alt,
        caption,
        name: src.split(/[?#]/, 1)[0]!.split("/").pop() || alt,
        mimeType: "image/*",
      };
    }),
  );

  protected open(event: MouseEvent, index: number): void {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.shiftKey ||
      event.metaKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    (event.currentTarget as HTMLAnchorElement).focus({ preventScroll: true });
    this.active.set(index);
  }
}
