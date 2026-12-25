import {
  ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output,
  afterRenderEffect, computed, signal, viewChild, viewChildren,
} from '@angular/core';
import { CxMenuComponent, CxMenuTriggerDirective, type CxMenuGroup } from '../../primitives/overlay/cx-menu';
import { type CxIconName } from '../../icons/manifest';
import { CxButtonComponent, type CxButtonMood } from '../../primitives/actions/cx-button';

export interface CxActionBarItem {
  id: string;
  name: string;
  icon?: CxIconName;
  mood?: CxButtonMood;
  disabled?: boolean;
}

export interface CxActionBarGroup {
  id?: string;
  items: readonly CxActionBarItem[];
}

export interface CxActionBarData {
  count: number;
  menu: readonly CxActionBarGroup[];
}

@Component({
  selector: 'cx-action-bar',
  imports: [CxButtonComponent, CxMenuComponent, CxMenuTriggerDirective],
  templateUrl: './cx-action-bar.component.html',
  styleUrl: './cx-action-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CxActionBarComponent {
  protected readonly data$ = signal<CxActionBarData | undefined>(undefined);

  @Input()
  public set data(value: CxActionBarData | null | undefined) {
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

    const actionIds = new Set<string>();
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

  @Output() readonly deselectAll = new EventEmitter<void>();
  @Output() readonly action = new EventEmitter<string>();

  private readonly frame = viewChild<ElementRef<HTMLElement>>('frame');
  private readonly bar = viewChild<ElementRef<HTMLElement>>('bar');
  private readonly rail = viewChild<ElementRef<HTMLElement>>('rail');
  private readonly slots = viewChildren<ElementRef<HTMLElement>>('slot');
  private readonly more = viewChild<ElementRef<HTMLElement>>('more');
  private readonly limit = signal(4);

  protected readonly candidates = computed(() =>
    (this.data$()?.menu ?? [])
      .filter(group => group.items.length)
      .flatMap((group, groupIndex) => group.items.map((item, index) => ({
        item, startsGroup: groupIndex > 0 && index === 0,
      })))
      .slice(0, 4),
  );
  protected readonly visibleCount = computed(() => Math.min(this.limit(), this.candidates().length));
  protected readonly overflow = computed<CxMenuGroup[]>(() => {
    let skip = this.visibleCount();
    const groups: CxMenuGroup[] = [];
    for (const group of this.data$()?.menu ?? []) {
      const remaining = group.items.slice(skip);
      skip = Math.max(0, skip - group.items.length);
      if (!remaining.length) continue;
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
  });

  constructor() {
    afterRenderEffect(onCleanup => {
      const frame = this.frame()?.nativeElement;
      const bar = this.bar()?.nativeElement;
      const rail = this.rail()?.nativeElement;
      const more = this.more()?.nativeElement;
      const slots = this.slots().map(slot => slot.nativeElement);
      const total = this.data$()?.menu.reduce((n, group) => n + group.items.length, 0) ?? 0;
      if (!frame || !bar || !rail || !more || typeof ResizeObserver === 'undefined') return;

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
          if (width > available) break;
          count++;
        }
        if (count < total) {
          width = more.getBoundingClientRect().width;
          count = 0;
          for (const slot of slots) {
            width += gap + slot.getBoundingClientRect().width;
            if (width > available) break;
            count++;
          }
        }
        this.limit.set(count);
      };
      const observer = new ResizeObserver(fit);
      for (const node of [frame, bar, more, ...slots]) observer.observe(node);
      onCleanup(() => observer.disconnect());
      fit();
    });
  }

  protected onAction(id: string): void {
    const item = this.data$()?.menu.flatMap(group => group.items).find(command => command.id === id);
    if (item && !item.disabled) this.action.emit(id);
  }
}
