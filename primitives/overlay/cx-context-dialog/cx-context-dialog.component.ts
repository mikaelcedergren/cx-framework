import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  afterEveryRender,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { CxButtonComponent, type CxButtonMood } from '../../actions/cx-button';
import { eventMatchesShortcut } from '../../actions/shared/shortcuts';
import { measureCxPointedSurface, type CxFloatingSide } from '../floating-surface';
import { observeOverlayZoom, overlayZoom } from '../overlay-zoom';
import { CxHostVisibilityObserver, isHostVisible } from '../../shared/host-visibility';
import { CxOverlayStateService, type CxOverlayStateHandle } from '../overlay-state';

export type CxContextDialogMood = Extract<CxButtonMood, 'primary' | 'default' | 'warning' | 'danger'>;
export type CxContextDialogPlacement = 'inline' | 'auto' | CxFloatingSide;
export type CxContextDialogAlign = 'bottomLeft' | 'topLeft';

let cxContextDialogId = 0;

@Component({
  selector: 'cx-context-dialog',
  imports: [CxButtonComponent],
  templateUrl: './cx-context-dialog.component.html',
  styleUrl: './cx-context-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.cx-context-dialog-host--anchored]': 'anchored' },
})
export class CxContextDialogComponent implements OnDestroy {
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly overlayState = inject(CxOverlayStateService);
  private readonly instanceId = ++cxContextDialogId;
  private overlayHandle?: CxOverlayStateHandle;
  private destroying = false;
  private readonly surface = viewChild<ElementRef<HTMLElement>>('surface');
  private readonly arrow = viewChild<ElementRef<HTMLElement>>('arrow');
  private reposition?: () => void;
  private readonly side = signal<CxFloatingSide | undefined>(undefined);
  protected get anchored(): boolean {
    return this.placement !== 'inline';
  }
  protected get resolvedSide(): CxFloatingSide | undefined {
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
      if (this.anchored && this.overlayHandle) this.attachToInvoker(this.overlayHandle, destroyRef);
      // A later resize may change sides. Play the entrance only on open.
      const surface = this.surfaceElement();
      if (surface && this.resolvedSide) surface.dataset['entry'] = this.resolvedSide;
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

  ngOnDestroy(): void {
    this.destroying = true;
    this.reposition = undefined;
    this.prepareFocusRestoration();
    this.overlayState.release(this.overlayHandle);
    this.overlayHandle = undefined;
  }

  @Input() heading = 'Confirm action';
  @Input() description = 'Review this before continuing.';
  @Input() confirmText = 'Confirm';
  @Input() cancelText = 'Cancel';
  @Input() mood: CxContextDialogMood = 'primary';
  @Input() align: CxContextDialogAlign = 'bottomLeft';
  @Input() dismissible = false;
  @Input() placement: CxContextDialogPlacement = 'inline';
  @Input() confirmDisabled = false;

  @Output() readonly confirm = new EventEmitter<void>();
  @Output() readonly cancel = new EventEmitter<void>();

  protected readonly headingId = `cx-context-dialog-heading-${this.instanceId}`;
  protected readonly descriptionId = `cx-context-dialog-description-${this.instanceId}`;

  protected get hasHeading(): boolean {
    return this.heading.trim().length > 0;
  }

  protected get hasDescription(): boolean {
    return this.description.trim().length > 0;
  }

  protected get hasConfirmAction(): boolean {
    return this.confirmText.trim().length > 0;
  }

  protected get hasCancelAction(): boolean {
    return this.cancelText.trim().length > 0;
  }

  protected get hasActions(): boolean {
    return this.hasConfirmAction || this.hasCancelAction;
  }

  protected get actionOnlyAccessibleName(): string | null {
    if (this.hasHeading || this.hasDescription) {
      return null;
    }
    return this.meaningfulConfirmText || this.meaningfulCancelText || null;
  }

  protected onCancel(): void {
    this.cancel.emit();
  }

  protected onConfirm(): void {
    if (!this.confirmDisabled) this.confirm.emit();
  }

  private get meaningfulConfirmText(): string {
    const text = this.confirmText.trim();
    return text.toLocaleLowerCase() === 'confirm' ? '' : text;
  }

  private get meaningfulCancelText(): string {
    const text = this.cancelText.trim();
    return text.toLocaleLowerCase() === 'cancel' ? '' : text;
  }

  private surfaceElement(): HTMLElement | undefined {
    return this.surface()?.nativeElement;
  }

  private attachToInvoker(handle: CxOverlayStateHandle, destroyRef: DestroyRef): void {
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
      if (this.destroying) return;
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
      if (!visible) this.onCancel();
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

  private prepareFocusRestoration(): void {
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

  protected get shortcutAria(): string | null {
    const keys = [];
    if (this.hasCancelAction) keys.push('Escape');
    if (this.hasConfirmAction && !this.confirmDisabled) keys.push('Alt+Enter');
    return keys.join(' ') || null;
  }

  private readonly onShortcut = (event: KeyboardEvent): void => {
    if (event.isComposing || event.defaultPrevented || !eventMatchesShortcut(['Alt', 'Enter'], event)
        || !this.hasConfirmAction || !this.overlayState.isTopmost(this.overlayHandle)) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) this.onConfirm();
  };

  private readonly onOutsidePress = (event: PointerEvent): void => {
    // Check before nested pickers close and release their own overlay.
    if (!this.anchored || !this.dismissible || !this.overlayState.isTopmost(this.overlayHandle)) return;
    if (event.target instanceof Node && !this.surfaceElement()?.contains(event.target)) this.onCancel();
  };

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (this.anchored || !this.dismissible || !isHostVisible(this.host.nativeElement)) {
      return;
    }

    const target = event.target;
    if (target instanceof Node && this.host.nativeElement.contains(target)) {
      return;
    }

    this.onCancel();
  }
}
