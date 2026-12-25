export type CxFloatingSurfacePlacement = 'bottom' | 'top';
export type CxFloatingSurfaceAlign = 'start' | 'end';

export interface CxFloatingSurfaceInput {
  triggerRect: Pick<DOMRect, 'left' | 'top' | 'right' | 'bottom'>;
  viewportWidth: number;
  viewportHeight: number;
  width: number;
  estimatedHeight: number;
  minWidth?: number;
  align?: CxFloatingSurfaceAlign;
  viewportPadding?: number;
  gap?: number;
  /**
   * Keep the surface on this side instead of re-deciding. Placement is chosen
   * once when a surface opens; re-measures while it stays open pass the locked
   * side so content growth can never flip an open surface — it scrolls within
   * the side's max-height instead.
   */
  lockedPlacement?: CxFloatingSurfacePlacement;
}

export interface CxFloatingSurfaceMetrics {
  width: number;
  left: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
  placement: CxFloatingSurfacePlacement;
}

export function measureCxFloatingSurface(input: CxFloatingSurfaceInput): CxFloatingSurfaceMetrics {
  const viewportPadding = input.viewportPadding ?? 8;
  const gap = input.gap ?? 8;
  const maxViewportWidth = Math.max(input.viewportWidth - viewportPadding * 2, 0);
  const minWidth = Math.max(0, Math.min(input.minWidth ?? 0, maxViewportWidth));
  const width = Math.floor(clamp(input.width, minWidth, maxViewportWidth));
  const spaceBelow = input.viewportHeight - input.triggerRect.bottom - viewportPadding - gap;
  const spaceAbove = input.triggerRect.top - viewportPadding - gap;
  const placement: CxFloatingSurfacePlacement =
    input.lockedPlacement ??
    (spaceBelow < input.estimatedHeight && spaceAbove > spaceBelow ? 'top' : 'bottom');
  const maxHeight = Math.max(placement === 'top' ? spaceAbove : spaceBelow, 0);
  const align = input.align ?? 'start';
  const leftBase = align === 'end' ? input.triggerRect.right - width : input.triggerRect.left;
  const left = Math.floor(clamp(leftBase, viewportPadding, input.viewportWidth - width - viewportPadding));

  return {
    width,
    left,
    top: placement === 'bottom' ? input.triggerRect.bottom + gap : undefined,
    bottom: placement === 'top' ? Math.max(input.viewportHeight - input.triggerRect.top + gap, viewportPadding) : undefined,
    maxHeight,
    placement,
  };
}

function clamp(value: number, min: number, max: number): number {
  if (max < min) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export type CxFloatingSide = 'top' | 'right' | 'bottom' | 'left';

/** A pointed surface prefers a centered edge. Shift along that edge only
 * when no centered placement fits, keeping the pointer on its invoker. */
export function measureCxPointedSurface(input: Omit<CxFloatingSurfaceInput, 'lockedPlacement' | 'align' | 'minWidth'> & {
  preferred?: CxFloatingSide;
}) {
  const { triggerRect: rect, viewportWidth: vw, viewportHeight: vh } = input;
  const pad = input.viewportPadding ?? 8;
  const gap = input.gap ?? 8;
  const width = Math.min(input.width, Math.max(0, vw - pad * 2));
  const height = Math.min(input.estimatedHeight, Math.max(0, vh - pad * 2));
  const cx = (Math.max(0, rect.left) + Math.min(vw, rect.right)) / 2;
  const cy = (Math.max(0, rect.top) + Math.min(vh, rect.bottom)) / 2;
  const x = cx - width / 2;
  const y = cy - height / 2;
  const positions = {
    bottom: { left: x, top: rect.bottom + gap },
    top: { left: x, top: rect.top - gap - height },
    right: { left: rect.right + gap, top: y },
    left: { left: rect.left - gap - width, top: y },
  };
  const order: CxFloatingSide[] = ['bottom', 'top', 'right', 'left'];
  const sides = input.preferred ? [input.preferred, ...order.filter(side => side !== input.preferred)] : order;
  const side = sides.find(key => {
    const { left, top } = positions[key];
    return left >= pad && top >= pad && left + width <= vw - pad && top + height <= vh - pad;
  }) ?? sides.find(key => {
    const { left, top } = positions[key];
    return key === 'left' || key === 'right'
      ? left >= pad && left + width <= vw - pad
      : top >= pad && top + height <= vh - pad;
  }) ?? (rect.top > vh - rect.bottom ? 'top' : 'bottom');
  const horizontal = side === 'left' || side === 'right';
  const left = clamp(positions[side].left, pad, vw - width - pad);
  const top = clamp(positions[side].top, pad, vh - height - pad);
  const offset = horizontal ? cy - top : cx - left;
  const edge = horizontal ? height : width;
  return { side, left, top, arrow: clamp(offset, gap * 2, edge - gap * 2) };
}
