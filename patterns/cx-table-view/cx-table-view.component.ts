import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
  computed,
  contentChildren,
  effect,
  input,
  viewChild,
  signal,
} from '@angular/core';
import {
  CxFilterBarComponent,
  type CxFilterBarColumnOption,
  type CxFilterBarFilter,
  type CxFilterBarMode,
  type CxFilterBarQueryTranslation,
} from '../cx-filter-bar';
import { CxCardComponent } from '../../primitives/display/cx-card';
import { CxToggleChipComponent } from '../../primitives/inputs/cx-toggle-chip';
import { CxIconComponent, type CxIconMood } from '../../primitives/media/cx-icon';
import type { CxIconName } from '../../icons/manifest';
import { type CxToggleChipGroupOption } from '../../primitives/inputs/cx-toggle-chip-group';
import {
  CxTableComponent,
  CxTableCellDirective,
  type CxTableColumn,
  type CxTableDensity,
  type CxTableRowActivation,
  type CxTableSelectionMode,
  type CxTableColumnPinChangeEvent,
  type CxTableColumnVisibilityChangeEvent,
  type CxTableRowActivateEvent,
  type CxTableRow,
  type CxTableRowMenuSelectEvent,
  type CxTableSort,
  type CxTableSortDirection,
  type CxTableStateMessage,
  type CxTableEmptyStateAction,
} from '../../primitives/data/cx-table';
import {
  type CxColumnFilterLoadMoreEvent,
  type CxColumnFilterQueryChangeEvent,
  type CxColumnFilterValueMap,
  normalizeCxColumnFilterValueMap,
} from '../../primitives/data/cx-column-filter-editor';
import { type CxButtonGroupOption } from '../../primitives/actions/cx-button-group';
import { type CxDropdownOption } from '../../primitives/inputs/cx-dropdown';
import { type CxMenuItem } from '../../primitives/overlay/cx-menu';
import { CxPaginationComponent, type CxPaginationPage } from '../../primitives/navigation/cx-pagination';
import { CxActionBarComponent, type CxActionBarData } from '../cx-action-bar';
import {
  type CxQueryFieldCondition,
  type CxQueryFieldDefinition,
  type CxQueryFieldValueRetryEvent,
  type CxQueryFieldValueSearchEvent,
} from '../../primitives/data/cx-query-field';

export type CxTableViewPaginationMode = 'none' | 'pages';

export interface CxTableViewSummaryItem {
  id: string;
  label: string;
  count: number;
  icon?: CxIconName;
  mood?: CxIconMood;
  selected: boolean;
}

@Component({
  selector: 'cx-table-view',
  imports: [CommonModule, CxCardComponent, CxIconComponent, CxToggleChipComponent, CxActionBarComponent, CxFilterBarComponent, CxPaginationComponent, CxTableComponent, CxTableCellDirective],
  templateUrl: './cx-table-view.component.html',
  styleUrl: './cx-table-view.component.scss',
  host: { '[class.cx-table-view-sticky]': 'stickyFilterBar()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CxTableViewComponent implements OnChanges {
  protected readonly customCells = contentChildren(CxTableCellDirective, { descendants: true });
  private readonly columnsState = signal<readonly CxTableColumn[]>([]);
  private readonly columnOptionsState = signal<CxFilterBarColumnOption[]>([]);
  private readonly visibleColumnIdsState = signal<string[]>([]);
  private readonly pinnedColumnIdsState = signal<string[]>([]);
  private readonly filterValuesState = signal<CxColumnFilterValueMap>({});

  @ViewChild(CxFilterBarComponent)
  private readonly filterBar?: CxFilterBarComponent;

  @ViewChild(CxTableComponent)
  private readonly table?: CxTableComponent;

  private readonly surface = viewChild<ElementRef<HTMLElement>>('surface');
  private readonly controls = viewChild<ElementRef<HTMLElement>>('controls');
  private readonly summary = viewChild<ElementRef<HTMLElement>>('summary');
  private readonly strip = viewChild<ElementRef<HTMLElement>>('strip');
  readonly stickyFilterBar = input(false);
  readonly stickyAbove = input<HTMLElement>();
  @Input() summaryItems: readonly CxTableViewSummaryItem[] = [];
  @Output() readonly summarySelect = new EventEmitter<string>();

  protected readonly controlsOffset = signal(0);
  protected readonly headerOffset = signal(0);
  protected readonly compactSummary = signal(false);
  protected readonly stripOffset = signal(0);
  protected readonly shortViewport = signal(false);
  private resetScroll?: () => void;

  // Stick within the existing page (or a workbench's own scroll area).
  // The page keeps its gutters and the table never creates a second viewport.
  private readonly observeControls = effect((onCleanup) => {
    const surface = this.surface()?.nativeElement;
    const controls = this.controls()?.nativeElement;
    if (!this.stickyFilterBar() || !surface || !controls || typeof ResizeObserver === 'undefined') {
      this.headerOffset.set(0);
      this.compactSummary.set(false);
      this.shortViewport.set(false);
      return;
    }
    const above = this.stickyAbove();
    const summary = this.summary()?.nativeElement;
    const strip = this.strip()?.nativeElement;
    let parent = surface.parentElement;
    while (parent && !/^(auto|scroll|hidden)$/.test(getComputedStyle(parent).overflowY)) {
      parent = parent.parentElement;
    }
    const viewport = parent ?? document.documentElement;
    const scrollTarget = parent ?? window;
    let travel = 0;
    let inset = 0;
    const distance = () => inset + (parent ? parent.getBoundingClientRect().top + parent.clientTop : 0)
      - surface.getBoundingClientRect().top;
    const sync = () => {
      if (!summary) return;
      const moved = Math.min(travel, Math.max(0, distance()));
      this.compactSummary.set(travel > 0 && moved >= travel / 2);
      this.stripOffset.set((moved - travel) / 2);
    };
    const observer = new ResizeObserver(() => {
      inset = above?.offsetHeight ?? 0;
      this.shortViewport.set(viewport.clientHeight - inset < 544);
      travel = (summary?.offsetHeight ?? 0) - (strip?.offsetHeight ?? 0);
      this.controlsOffset.set(inset - travel);
      this.headerOffset.set(inset + controls.offsetHeight - travel);
      sync();
    });
    for (const element of [viewport, above, controls, summary, strip]) {
      if (element) observer.observe(element);
    }
    this.resetScroll = () => {
      const offset = distance();
      if (offset <= 0) return;
      if (above) scrollTarget.scrollTo({ top: 0, behavior: 'instant' });
      else scrollTarget.scrollBy({ top: -offset, behavior: 'instant' });
    };
    if (summary) scrollTarget.addEventListener('scroll', sync, { passive: true });
    onCleanup(() => {
      observer.disconnect();
      scrollTarget.removeEventListener('scroll', sync);
      this.resetScroll = undefined;
    });
  });

  ngOnChanges(changes: SimpleChanges): void {
    const page = changes['page'];
    const newPage = page && (
      page.previousValue?.number !== page.currentValue?.number ||
      page.previousValue?.size !== page.currentValue?.size
    );
    if (newPage || changes['queryConditions'] || changes['filterValues'] ||
        changes['selectedQuickFilterId'] || changes['selectedToggleFilterIds'] || changes['sort']) {
      this.resetScroll?.();
    }
  }

  @Input() heading = '';
  @Input() showFilterBar = true;
  @Input() showActiveFilters = true;
  @Input() filterBarMode: CxFilterBarMode = 'filters';
  @Input() quickFilters: CxButtonGroupOption[] = [];
  @Input() selectedQuickFilterId: string | undefined;
  @Input() toggleFilters: CxToggleChipGroupOption[] = [];
  @Input() selectedToggleFilterIds: string[] = [];
  @Input() queryValue = '';
  @Input() queryFields: readonly CxQueryFieldDefinition[] = [];
  @Input() queryConditions: readonly CxQueryFieldCondition[] = [];
  @Input() queryToFilterTranslation: CxFilterBarQueryTranslation | undefined;
  @Input() filtersToQueryConditions: readonly CxQueryFieldCondition[] | undefined;
  @Input() queryAriaLabel = 'Search query';
  @Input() savedViews: CxMenuItem[] = [];
  @Input() groupByOptions: CxButtonGroupOption[] = [];
  @Input() groupBy = 'none';
  @Input() sortOptions: CxDropdownOption[] = [];
  @Input() sortBy: string | undefined = 'none';
  @Input() sortDirection: CxTableSortDirection = 'asc';
  @Input() thenBy: string | undefined = 'none';
  @Input() thenByDirection: CxTableSortDirection = 'asc';
  @Input()
  public set columnOptions(value: CxFilterBarColumnOption[]) {
    this.columnOptionsState.set(value);
  }
  public get columnOptions(): CxFilterBarColumnOption[] {
    return this.columnOptionsState();
  }
  @Input()
  public set visibleColumnIds(value: string[]) {
    this.visibleColumnIdsState.set(value);
  }
  public get visibleColumnIds(): string[] {
    return this.visibleColumnIdsState();
  }
  @Input()
  public set pinnedColumnIds(value: string[]) {
    this.pinnedColumnIdsState.set(value);
  }
  public get pinnedColumnIds(): string[] {
    return this.pinnedColumnIdsState();
  }
  @Input()
  public set columns(value: readonly CxTableColumn[] | undefined) {
    this.columnsState.set(value ?? []);
  }
  public get columns(): readonly CxTableColumn[] {
    return this.columnsState();
  }
  @Input() rows: readonly CxTableRow[] = [];
  @Input() density: CxTableDensity = 'comfortable';
  @Input() rowActivation: CxTableRowActivation = 'none';
  @Input() showHeaders = true;
  @Input() columnsResizable = true;
  @Input() columnsReorderable = true;
  @Input() stickyHeader = false;
  @Input() zebra = false;
  @Input() loading = false;
  @Input() showRowActions = true;
  @Input() rightClickMenu = true;
  @Input() emptyState: CxTableStateMessage = {
    heading: 'No results to display.',
    visual: 'none',
  };
  @Input() emptyStateAction: CxTableEmptyStateAction | undefined;
  @Input() noMatchesState: CxTableStateMessage = {
    heading: 'No results match this view.',
    visual: 'none',
  };
  @Input() sort: CxTableSort | undefined;
  @Input() activeRowId: string | undefined;
  @Input() selectionMode: CxTableSelectionMode = 'none';
  @Input() selectedRowIds: string[] = [];
  @Input() paginationMode: CxTableViewPaginationMode = 'none';
  @Input() page: CxPaginationPage | undefined;
  @Input() pageSizes: readonly number[] = [10, 25, 50, 100];
  @Input() actionBarData: CxActionBarData | undefined;

  @Input()
  public set filterValues(value: CxColumnFilterValueMap | undefined) {
    this.filterValuesState.set({ ...(value ?? {}) });
  }

  @Output() readonly filterBarModeChange = new EventEmitter<CxFilterBarMode>();
  @Output() readonly selectedQuickFilterIdChange = new EventEmitter<string>();
  @Output() readonly selectedToggleFilterIdsChange = new EventEmitter<string[]>();
  @Output() readonly filterValuesChange = new EventEmitter<CxColumnFilterValueMap>();
  @Output() readonly filterQueryChange = new EventEmitter<CxColumnFilterQueryChangeEvent>();
  @Output() readonly filterLoadMore = new EventEmitter<CxColumnFilterLoadMoreEvent>();
  @Output() readonly queryValueChange = new EventEmitter<string>();
  @Output() readonly queryConditionsChange = new EventEmitter<readonly CxQueryFieldCondition[]>();
  @Output() readonly queryValueSearch = new EventEmitter<CxQueryFieldValueSearchEvent>();
  @Output() readonly queryValueRetry = new EventEmitter<CxQueryFieldValueRetryEvent>();
  @Output() readonly savedViewSelect = new EventEmitter<string>();
  @Output() readonly activeSavedViewIdChange = new EventEmitter<string | undefined>();
  @Output() readonly densityChange = new EventEmitter<CxTableDensity>();
  @Output() readonly groupByChange = new EventEmitter<string>();
  @Output() readonly sortByChange = new EventEmitter<string | undefined>();
  @Output() readonly sortDirectionChange = new EventEmitter<CxTableSortDirection>();
  @Output() readonly thenByChange = new EventEmitter<string | undefined>();
  @Output() readonly thenByDirectionChange = new EventEmitter<CxTableSortDirection>();
  @Output() readonly visibleColumnIdsChange = new EventEmitter<string[]>();
  @Output() readonly pinnedColumnIdsChange = new EventEmitter<string[]>();
  @Input() actions: CxMenuItem[] = [];
  @Output() readonly actionSelect = new EventEmitter<string>();
  @Output() readonly resetTable = new EventEmitter<void>();
  @Output() readonly sortChange = new EventEmitter<CxTableSort | undefined>();
  @Output() readonly columnOrderChange = new EventEmitter<string[]>();
  @Output() readonly activeRowIdChange = new EventEmitter<string | undefined>();
  @Output() readonly emptyStateActionSelect = new EventEmitter<CxTableEmptyStateAction>();
  @Output() readonly rowActivate = new EventEmitter<CxTableRowActivateEvent>();
  @Output() readonly selectedRowIdsChange = new EventEmitter<string[]>();
  @Output() readonly rowMenuItemSelect = new EventEmitter<CxTableRowMenuSelectEvent>();
  @Output() readonly pageChange = new EventEmitter<CxPaginationPage>();
  @Output() readonly actionBarDeselectAll = new EventEmitter<void>();
  @Output() readonly actionBarAction = new EventEmitter<string>();

  /** Consumer-triggered filter/query transition, including loss confirmation. */
  public requestModeSwitch(): void {
    this.filterBar?.requestModeSwitch();
  }

  protected get hasHeading(): boolean {
    return this.heading.trim().length > 0;
  }

  protected get showPagination(): boolean {
    return this.paginationMode === 'pages' && this.page !== undefined;
  }

  protected readonly filters$ = computed<CxFilterBarFilter[]>(() =>
    this.columnsState()
      .filter((column): column is CxTableColumn & { filter: NonNullable<CxTableColumn['filter']> } =>
        column.filter !== undefined,
      )
      .map(column => ({
        id: column.id,
        label: column.label,
        filter: column.filter,
      })),
  );
  protected readonly resolvedFilterValues$ = computed(() =>
    normalizeCxColumnFilterValueMap(
      Object.fromEntries(this.filters$().map(filter => [filter.id, filter.filter])),
      this.filterValuesState(),
    ),
  );

  // Keep the composed table's columns stable during its own interaction updates.
  protected readonly visibleColumns$ = computed<CxTableColumn[]>(() => {
    const pinnedIds = new Set(this.pinnedColumnIds);
    const columnOptionsById = new Map(this.columnOptions.map(option => [option.id, option]));
    if (this.visibleColumnIds.length === 0) {
      return this.columns.map(column => ({
        ...column,
        pinned: pinnedIds.has(column.id),
        pinnable: this.columnIsPinnable(column, columnOptionsById),
        hideable: this.columnIsHideable(column, columnOptionsById),
      }));
    }
    const visibleIds = new Set(this.visibleColumnIds);
    return this.columns
      .filter(column => visibleIds.has(column.id))
      .map(column => ({
        ...column,
        pinned: pinnedIds.has(column.id),
        pinnable: this.columnIsPinnable(column, columnOptionsById),
        hideable: this.columnIsHideable(column, columnOptionsById),
      }));
  });

  private columnIsPinnable(column: CxTableColumn, columnOptionsById: Map<string, CxFilterBarColumnOption>): boolean {
    const option = columnOptionsById.get(column.id);
    return column.pinnable ?? (option !== undefined && option.pinnable !== false);
  }

  private columnIsHideable(column: CxTableColumn, columnOptionsById: Map<string, CxFilterBarColumnOption>): boolean {
    return column.hideable ?? columnOptionsById.has(column.id);
  }

  protected onColumnPinChange(event: CxTableColumnPinChangeEvent): void {
    const visibleIds = this.resolvedVisibleColumnIds();
    if (!visibleIds.includes(event.columnId)) {
      return;
    }
    const current = this.pinnedColumnIds.filter(id => visibleIds.includes(id));
    const next = event.pinned
      ? current.includes(event.columnId)
        ? current
        : [...current, event.columnId]
      : current.filter(id => id !== event.columnId);
    this.pinnedColumnIdsChange.emit(next);
  }

  protected onColumnVisibilityChange(event: CxTableColumnVisibilityChangeEvent): void {
    if (event.visible) {
      return;
    }
    const current = this.resolvedVisibleColumnIds();
    if (!current.includes(event.columnId) || current.length <= 1) {
      return;
    }
    const next = current.filter(id => id !== event.columnId);
    this.visibleColumnIdsChange.emit(next);
    if (this.pinnedColumnIds.includes(event.columnId)) {
      this.pinnedColumnIdsChange.emit(this.pinnedColumnIds.filter(id => id !== event.columnId));
    }
  }

  protected onFilterValuesChange(values: CxColumnFilterValueMap): void {
    this.filterValuesState.set(values);
    this.filterBar?.invalidateSavedViewSelection();
    this.filterValuesChange.emit(values);
  }

  protected onFilterPopoverOpenChange(open: boolean): void {
    if (open) {
      this.table?.closeColumnHeaderMenu(false);
    }
  }

  protected onColumnHeaderMenuOpenChange(open: boolean): void {
    if (open) {
      this.filterBar?.closeFilterPopover(false);
    }
  }

  private resolvedVisibleColumnIds(): string[] {
    return this.visibleColumnIds.length > 0 ? this.visibleColumnIds : this.columns.map(column => column.id);
  }
}
