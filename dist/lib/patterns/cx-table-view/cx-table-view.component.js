import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewChild, computed, contentChildren, effect, input, viewChild, signal, } from '@angular/core';
import { CxFilterBarComponent, } from '../cx-filter-bar/index.js';
import { CxCardComponent } from '../../primitives/display/cx-card/index.js';
import { CxToggleChipComponent } from '../../primitives/inputs/cx-toggle-chip/index.js';
import { CxIconComponent } from '../../primitives/media/cx-icon/index.js';
import { CxTableComponent, CxTableCellDirective, } from '../../primitives/data/cx-table/index.js';
import { normalizeCxColumnFilterValueMap, } from '../../primitives/data/cx-column-filter-editor/index.js';
import { CxPaginationComponent } from '../../primitives/navigation/cx-pagination/index.js';
import { CxActionBarComponent } from '../cx-action-bar/index.js';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
export class CxTableViewComponent {
    customCells = contentChildren(CxTableCellDirective, { ...(ngDevMode ? { debugName: "customCells" } : /* istanbul ignore next */ {}), descendants: true });
    columnsState = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "columnsState" }] : /* istanbul ignore next */ []));
    columnOptionsState = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "columnOptionsState" }] : /* istanbul ignore next */ []));
    visibleColumnIdsState = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleColumnIdsState" }] : /* istanbul ignore next */ []));
    pinnedColumnIdsState = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pinnedColumnIdsState" }] : /* istanbul ignore next */ []));
    filterValuesState = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filterValuesState" }] : /* istanbul ignore next */ []));
    filterBar;
    table;
    surface = viewChild('surface', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "surface" }] : /* istanbul ignore next */ []));
    controls = viewChild('controls', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "controls" }] : /* istanbul ignore next */ []));
    summary = viewChild('summary', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    strip = viewChild('strip', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "strip" }] : /* istanbul ignore next */ []));
    stickyFilterBar = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "stickyFilterBar" }] : /* istanbul ignore next */ []));
    stickyAbove = input(/* @ts-ignore */
    ...(ngDevMode ? [undefined, { debugName: "stickyAbove" }] : /* istanbul ignore next */ []));
    summaryItems = [];
    summarySelect = new EventEmitter();
    controlsOffset = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "controlsOffset" }] : /* istanbul ignore next */ []));
    headerOffset = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "headerOffset" }] : /* istanbul ignore next */ []));
    compactSummary = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "compactSummary" }] : /* istanbul ignore next */ []));
    stripOffset = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "stripOffset" }] : /* istanbul ignore next */ []));
    shortViewport = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "shortViewport" }] : /* istanbul ignore next */ []));
    resetScroll;
    // Stick within the existing page (or a workbench's own scroll area).
    // The page keeps its gutters and the table never creates a second viewport.
    observeControls = effect((onCleanup) => {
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
            if (!summary)
                return;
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
            if (element)
                observer.observe(element);
        }
        this.resetScroll = () => {
            const offset = distance();
            if (offset <= 0)
                return;
            if (above)
                scrollTarget.scrollTo({ top: 0, behavior: 'instant' });
            else
                scrollTarget.scrollBy({ top: -offset, behavior: 'instant' });
        };
        if (summary)
            scrollTarget.addEventListener('scroll', sync, { passive: true });
        onCleanup(() => {
            observer.disconnect();
            scrollTarget.removeEventListener('scroll', sync);
            this.resetScroll = undefined;
        });
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "observeControls" }] : /* istanbul ignore next */ []));
    ngOnChanges(changes) {
        const page = changes['page'];
        const newPage = page && (page.previousValue?.number !== page.currentValue?.number ||
            page.previousValue?.size !== page.currentValue?.size);
        if (newPage || changes['queryConditions'] || changes['filterValues'] ||
            changes['selectedQuickFilterId'] || changes['selectedToggleFilterIds'] || changes['sort']) {
            this.resetScroll?.();
        }
    }
    heading = '';
    showFilterBar = true;
    showActiveFilters = true;
    filterBarMode = 'filters';
    quickFilters = [];
    selectedQuickFilterId;
    toggleFilters = [];
    selectedToggleFilterIds = [];
    queryValue = '';
    queryFields = [];
    queryConditions = [];
    queryToFilterTranslation;
    filtersToQueryConditions;
    queryAriaLabel = 'Search query';
    savedViews = [];
    groupByOptions = [];
    groupBy = 'none';
    sortOptions = [];
    sortBy = 'none';
    sortDirection = 'asc';
    thenBy = 'none';
    thenByDirection = 'asc';
    set columnOptions(value) {
        this.columnOptionsState.set(value);
    }
    get columnOptions() {
        return this.columnOptionsState();
    }
    set visibleColumnIds(value) {
        this.visibleColumnIdsState.set(value);
    }
    get visibleColumnIds() {
        return this.visibleColumnIdsState();
    }
    set pinnedColumnIds(value) {
        this.pinnedColumnIdsState.set(value);
    }
    get pinnedColumnIds() {
        return this.pinnedColumnIdsState();
    }
    set columns(value) {
        this.columnsState.set(value ?? []);
    }
    get columns() {
        return this.columnsState();
    }
    rows = [];
    density = 'comfortable';
    rowActivation = 'none';
    showHeaders = true;
    columnsResizable = true;
    columnsReorderable = true;
    stickyHeader = false;
    zebra = false;
    loading = false;
    showRowActions = true;
    rightClickMenu = true;
    emptyState = {
        heading: 'No results to display.',
        visual: 'none',
    };
    emptyStateAction;
    noMatchesState = {
        heading: 'No results match this view.',
        visual: 'none',
    };
    sort;
    activeRowId;
    selectionMode = 'none';
    selectedRowIds = [];
    paginationMode = 'none';
    page;
    pageSizes = [10, 25, 50, 100];
    actionBarData;
    set filterValues(value) {
        this.filterValuesState.set({ ...(value ?? {}) });
    }
    filterBarModeChange = new EventEmitter();
    selectedQuickFilterIdChange = new EventEmitter();
    selectedToggleFilterIdsChange = new EventEmitter();
    filterValuesChange = new EventEmitter();
    filterQueryChange = new EventEmitter();
    filterLoadMore = new EventEmitter();
    queryValueChange = new EventEmitter();
    queryConditionsChange = new EventEmitter();
    queryValueSearch = new EventEmitter();
    queryValueRetry = new EventEmitter();
    savedViewSelect = new EventEmitter();
    activeSavedViewIdChange = new EventEmitter();
    densityChange = new EventEmitter();
    groupByChange = new EventEmitter();
    sortByChange = new EventEmitter();
    sortDirectionChange = new EventEmitter();
    thenByChange = new EventEmitter();
    thenByDirectionChange = new EventEmitter();
    visibleColumnIdsChange = new EventEmitter();
    pinnedColumnIdsChange = new EventEmitter();
    actions = [];
    actionSelect = new EventEmitter();
    resetTable = new EventEmitter();
    sortChange = new EventEmitter();
    columnOrderChange = new EventEmitter();
    activeRowIdChange = new EventEmitter();
    emptyStateActionSelect = new EventEmitter();
    rowActivate = new EventEmitter();
    selectedRowIdsChange = new EventEmitter();
    rowMenuItemSelect = new EventEmitter();
    pageChange = new EventEmitter();
    actionBarDeselectAll = new EventEmitter();
    actionBarAction = new EventEmitter();
    /** Consumer-triggered filter/query transition, including loss confirmation. */
    requestModeSwitch() {
        this.filterBar?.requestModeSwitch();
    }
    get hasHeading() {
        return this.heading.trim().length > 0;
    }
    get showPagination() {
        return this.paginationMode === 'pages' && this.page !== undefined;
    }
    filters$ = computed(() => this.columnsState()
        .filter((column) => column.filter !== undefined)
        .map(column => ({
        id: column.id,
        label: column.label,
        filter: column.filter,
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filters$" }] : /* istanbul ignore next */ []));
    resolvedFilterValues$ = computed(() => normalizeCxColumnFilterValueMap(Object.fromEntries(this.filters$().map(filter => [filter.id, filter.filter])), this.filterValuesState()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "resolvedFilterValues$" }] : /* istanbul ignore next */ []));
    // Keep the composed table's columns stable during its own interaction updates.
    visibleColumns$ = computed(() => {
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
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleColumns$" }] : /* istanbul ignore next */ []));
    columnIsPinnable(column, columnOptionsById) {
        const option = columnOptionsById.get(column.id);
        return column.pinnable ?? (option !== undefined && option.pinnable !== false);
    }
    columnIsHideable(column, columnOptionsById) {
        return column.hideable ?? columnOptionsById.has(column.id);
    }
    onColumnPinChange(event) {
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
    onColumnVisibilityChange(event) {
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
    onFilterValuesChange(values) {
        this.filterValuesState.set(values);
        this.filterBar?.invalidateSavedViewSelection();
        this.filterValuesChange.emit(values);
    }
    onFilterPopoverOpenChange(open) {
        if (open) {
            this.table?.closeColumnHeaderMenu(false);
        }
    }
    onColumnHeaderMenuOpenChange(open) {
        if (open) {
            this.filterBar?.closeFilterPopover(false);
        }
    }
    resolvedVisibleColumnIds() {
        return this.visibleColumnIds.length > 0 ? this.visibleColumnIds : this.columns.map(column => column.id);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxTableViewComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "22.2.2", type: CxTableViewComponent, isStandalone: true, selector: "cx-table-view", inputs: { stickyFilterBar: { classPropertyName: "stickyFilterBar", publicName: "stickyFilterBar", isSignal: true, isRequired: false, transformFunction: null }, stickyAbove: { classPropertyName: "stickyAbove", publicName: "stickyAbove", isSignal: true, isRequired: false, transformFunction: null }, summaryItems: { classPropertyName: "summaryItems", publicName: "summaryItems", isSignal: false, isRequired: false, transformFunction: null }, heading: { classPropertyName: "heading", publicName: "heading", isSignal: false, isRequired: false, transformFunction: null }, showFilterBar: { classPropertyName: "showFilterBar", publicName: "showFilterBar", isSignal: false, isRequired: false, transformFunction: null }, showActiveFilters: { classPropertyName: "showActiveFilters", publicName: "showActiveFilters", isSignal: false, isRequired: false, transformFunction: null }, filterBarMode: { classPropertyName: "filterBarMode", publicName: "filterBarMode", isSignal: false, isRequired: false, transformFunction: null }, quickFilters: { classPropertyName: "quickFilters", publicName: "quickFilters", isSignal: false, isRequired: false, transformFunction: null }, selectedQuickFilterId: { classPropertyName: "selectedQuickFilterId", publicName: "selectedQuickFilterId", isSignal: false, isRequired: false, transformFunction: null }, toggleFilters: { classPropertyName: "toggleFilters", publicName: "toggleFilters", isSignal: false, isRequired: false, transformFunction: null }, selectedToggleFilterIds: { classPropertyName: "selectedToggleFilterIds", publicName: "selectedToggleFilterIds", isSignal: false, isRequired: false, transformFunction: null }, queryValue: { classPropertyName: "queryValue", publicName: "queryValue", isSignal: false, isRequired: false, transformFunction: null }, queryFields: { classPropertyName: "queryFields", publicName: "queryFields", isSignal: false, isRequired: false, transformFunction: null }, queryConditions: { classPropertyName: "queryConditions", publicName: "queryConditions", isSignal: false, isRequired: false, transformFunction: null }, queryToFilterTranslation: { classPropertyName: "queryToFilterTranslation", publicName: "queryToFilterTranslation", isSignal: false, isRequired: false, transformFunction: null }, filtersToQueryConditions: { classPropertyName: "filtersToQueryConditions", publicName: "filtersToQueryConditions", isSignal: false, isRequired: false, transformFunction: null }, queryAriaLabel: { classPropertyName: "queryAriaLabel", publicName: "queryAriaLabel", isSignal: false, isRequired: false, transformFunction: null }, savedViews: { classPropertyName: "savedViews", publicName: "savedViews", isSignal: false, isRequired: false, transformFunction: null }, groupByOptions: { classPropertyName: "groupByOptions", publicName: "groupByOptions", isSignal: false, isRequired: false, transformFunction: null }, groupBy: { classPropertyName: "groupBy", publicName: "groupBy", isSignal: false, isRequired: false, transformFunction: null }, sortOptions: { classPropertyName: "sortOptions", publicName: "sortOptions", isSignal: false, isRequired: false, transformFunction: null }, sortBy: { classPropertyName: "sortBy", publicName: "sortBy", isSignal: false, isRequired: false, transformFunction: null }, sortDirection: { classPropertyName: "sortDirection", publicName: "sortDirection", isSignal: false, isRequired: false, transformFunction: null }, thenBy: { classPropertyName: "thenBy", publicName: "thenBy", isSignal: false, isRequired: false, transformFunction: null }, thenByDirection: { classPropertyName: "thenByDirection", publicName: "thenByDirection", isSignal: false, isRequired: false, transformFunction: null }, columnOptions: { classPropertyName: "columnOptions", publicName: "columnOptions", isSignal: false, isRequired: false, transformFunction: null }, visibleColumnIds: { classPropertyName: "visibleColumnIds", publicName: "visibleColumnIds", isSignal: false, isRequired: false, transformFunction: null }, pinnedColumnIds: { classPropertyName: "pinnedColumnIds", publicName: "pinnedColumnIds", isSignal: false, isRequired: false, transformFunction: null }, columns: { classPropertyName: "columns", publicName: "columns", isSignal: false, isRequired: false, transformFunction: null }, rows: { classPropertyName: "rows", publicName: "rows", isSignal: false, isRequired: false, transformFunction: null }, density: { classPropertyName: "density", publicName: "density", isSignal: false, isRequired: false, transformFunction: null }, rowActivation: { classPropertyName: "rowActivation", publicName: "rowActivation", isSignal: false, isRequired: false, transformFunction: null }, showHeaders: { classPropertyName: "showHeaders", publicName: "showHeaders", isSignal: false, isRequired: false, transformFunction: null }, columnsResizable: { classPropertyName: "columnsResizable", publicName: "columnsResizable", isSignal: false, isRequired: false, transformFunction: null }, columnsReorderable: { classPropertyName: "columnsReorderable", publicName: "columnsReorderable", isSignal: false, isRequired: false, transformFunction: null }, stickyHeader: { classPropertyName: "stickyHeader", publicName: "stickyHeader", isSignal: false, isRequired: false, transformFunction: null }, zebra: { classPropertyName: "zebra", publicName: "zebra", isSignal: false, isRequired: false, transformFunction: null }, loading: { classPropertyName: "loading", publicName: "loading", isSignal: false, isRequired: false, transformFunction: null }, showRowActions: { classPropertyName: "showRowActions", publicName: "showRowActions", isSignal: false, isRequired: false, transformFunction: null }, rightClickMenu: { classPropertyName: "rightClickMenu", publicName: "rightClickMenu", isSignal: false, isRequired: false, transformFunction: null }, emptyState: { classPropertyName: "emptyState", publicName: "emptyState", isSignal: false, isRequired: false, transformFunction: null }, emptyStateAction: { classPropertyName: "emptyStateAction", publicName: "emptyStateAction", isSignal: false, isRequired: false, transformFunction: null }, noMatchesState: { classPropertyName: "noMatchesState", publicName: "noMatchesState", isSignal: false, isRequired: false, transformFunction: null }, sort: { classPropertyName: "sort", publicName: "sort", isSignal: false, isRequired: false, transformFunction: null }, activeRowId: { classPropertyName: "activeRowId", publicName: "activeRowId", isSignal: false, isRequired: false, transformFunction: null }, selectionMode: { classPropertyName: "selectionMode", publicName: "selectionMode", isSignal: false, isRequired: false, transformFunction: null }, selectedRowIds: { classPropertyName: "selectedRowIds", publicName: "selectedRowIds", isSignal: false, isRequired: false, transformFunction: null }, paginationMode: { classPropertyName: "paginationMode", publicName: "paginationMode", isSignal: false, isRequired: false, transformFunction: null }, page: { classPropertyName: "page", publicName: "page", isSignal: false, isRequired: false, transformFunction: null }, pageSizes: { classPropertyName: "pageSizes", publicName: "pageSizes", isSignal: false, isRequired: false, transformFunction: null }, actionBarData: { classPropertyName: "actionBarData", publicName: "actionBarData", isSignal: false, isRequired: false, transformFunction: null }, filterValues: { classPropertyName: "filterValues", publicName: "filterValues", isSignal: false, isRequired: false, transformFunction: null }, actions: { classPropertyName: "actions", publicName: "actions", isSignal: false, isRequired: false, transformFunction: null } }, outputs: { summarySelect: "summarySelect", filterBarModeChange: "filterBarModeChange", selectedQuickFilterIdChange: "selectedQuickFilterIdChange", selectedToggleFilterIdsChange: "selectedToggleFilterIdsChange", filterValuesChange: "filterValuesChange", filterQueryChange: "filterQueryChange", filterLoadMore: "filterLoadMore", queryValueChange: "queryValueChange", queryConditionsChange: "queryConditionsChange", queryValueSearch: "queryValueSearch", queryValueRetry: "queryValueRetry", savedViewSelect: "savedViewSelect", activeSavedViewIdChange: "activeSavedViewIdChange", densityChange: "densityChange", groupByChange: "groupByChange", sortByChange: "sortByChange", sortDirectionChange: "sortDirectionChange", thenByChange: "thenByChange", thenByDirectionChange: "thenByDirectionChange", visibleColumnIdsChange: "visibleColumnIdsChange", pinnedColumnIdsChange: "pinnedColumnIdsChange", actionSelect: "actionSelect", resetTable: "resetTable", sortChange: "sortChange", columnOrderChange: "columnOrderChange", activeRowIdChange: "activeRowIdChange", emptyStateActionSelect: "emptyStateActionSelect", rowActivate: "rowActivate", selectedRowIdsChange: "selectedRowIdsChange", rowMenuItemSelect: "rowMenuItemSelect", pageChange: "pageChange", actionBarDeselectAll: "actionBarDeselectAll", actionBarAction: "actionBarAction" }, host: { properties: { "class.cx-table-view-sticky": "stickyFilterBar()" } }, queries: [{ propertyName: "customCells", predicate: CxTableCellDirective, descendants: true, isSignal: true }], viewQueries: [{ propertyName: "surface", first: true, predicate: ["surface"], descendants: true, isSignal: true }, { propertyName: "controls", first: true, predicate: ["controls"], descendants: true, isSignal: true }, { propertyName: "summary", first: true, predicate: ["summary"], descendants: true, isSignal: true }, { propertyName: "strip", first: true, predicate: ["strip"], descendants: true, isSignal: true }, { propertyName: "filterBar", first: true, predicate: CxFilterBarComponent, descendants: true }, { propertyName: "table", first: true, predicate: CxTableComponent, descendants: true }], usesOnChanges: true, ngImport: i0, template: "<div class=\"cx-table-view\">\n  <div #surface class=\"cx-table-view__surface\" [class.cx-table-view__surface--short]=\"shortViewport()\">\n    @if (summaryItems.length || hasHeading || showFilterBar) {\n      <div #controls class=\"cx-table-view__controls\" [style.top.px]=\"controlsOffset()\">\n        @if (summaryItems.length) {\n          <div #summary class=\"cx-table-view__summary\">\n            <div\n              class=\"cx-table-view__cards\"\n              [inert]=\"compactSummary()\"\n              [attr.aria-hidden]=\"compactSummary()\"\n            >\n              @for (item of summaryItems; track item.id) {\n                <cx-card\n                  interactive\n                  padding=\"md\"\n                  [ariaLabel]=\"item.count + ' ' + item.label + (item.selected ? ', clear filter' : '')\"\n                  (pressed)=\"summarySelect.emit(item.id)\"\n                >\n                  <div class=\"cx-table-view__metric\">\n                    <div>\n                      <strong>{{ item.count }}</strong>\n                      <span>{{ item.label }}</span>\n                    </div>\n                    @if (item.selected || item.icon) {\n                      <cx-icon\n                        [icon]=\"item.selected ? 'check' : item.icon\"\n                        [mood]=\"item.selected ? 'primary' : item.mood\"\n                        shape=\"circle-subtle\"\n                        size=\"32\"\n                        aria-hidden=\"true\"\n                      />\n                    }\n                  </div>\n                </cx-card>\n              }\n            </div>\n            @if (stickyFilterBar()) {\n              <div\n                #strip\n                class=\"cx-table-view__strip\"\n                [style.transform]=\"'translateY(' + stripOffset() + 'px)'\"\n                [inert]=\"!compactSummary()\"\n                [attr.aria-hidden]=\"!compactSummary()\"\n              >\n                @for (item of summaryItems; track item.id) {\n                  <cx-toggle-chip\n                    size=\"small\"\n                    [text]=\"item.count + ' ' + item.label\"\n                    [selected]=\"item.selected\"\n                    (selectedChange)=\"summarySelect.emit(item.id)\"\n                  />\n                }\n              </div>\n            }\n          </div>\n        }\n        <div class=\"cx-table-view__header\">\n          @if (hasHeading) {\n            <h2 class=\"cx-table-view__heading\">{{ heading }}</h2>\n          }\n          @if (showFilterBar) {\n            <cx-filter-bar\n              class=\"cx-table-view__filters\"\n              [mode]=\"filterBarMode\"\n              [showActiveFilters]=\"showActiveFilters\"\n              [quickFilters]=\"quickFilters\"\n              [selectedQuickFilterId]=\"selectedQuickFilterId\"\n              [toggleFilters]=\"toggleFilters\"\n              [selectedToggleFilterIds]=\"selectedToggleFilterIds\"\n              [filters]=\"filters$()\"\n              [filterValues]=\"resolvedFilterValues$()\"\n              [queryValue]=\"queryValue\"\n              [queryFields]=\"queryFields\"\n              [queryConditions]=\"queryConditions\"\n              [queryToFilterTranslation]=\"queryToFilterTranslation\"\n              [filtersToQueryConditions]=\"filtersToQueryConditions\"\n              [queryAriaLabel]=\"queryAriaLabel\"\n              [savedViews]=\"savedViews\"\n              [displayMode]=\"density === 'comfortable' ? 'comfortable' : 'compact'\"\n              [groupByOptions]=\"groupByOptions\"\n              [groupBy]=\"groupBy\"\n              [sortOptions]=\"sortOptions\"\n              [sortBy]=\"sortBy\"\n              [sortDirection]=\"sortDirection\"\n              [thenBy]=\"thenBy\"\n              [thenByDirection]=\"thenByDirection\"\n              [columnOptions]=\"columnOptions\"\n              [visibleColumnIds]=\"visibleColumnIds\"\n              [pinnedColumnIds]=\"pinnedColumnIds\"\n              (modeChange)=\"filterBarModeChange.emit($event)\"\n              (selectedQuickFilterIdChange)=\"selectedQuickFilterIdChange.emit($event)\"\n              (selectedToggleFilterIdsChange)=\"\n                selectedToggleFilterIdsChange.emit($event)\n              \"\n              (filterValuesChange)=\"onFilterValuesChange($event)\"\n              (filterQueryChange)=\"filterQueryChange.emit($event)\"\n              (filterLoadMore)=\"filterLoadMore.emit($event)\"\n              (filterPopoverOpenChange)=\"onFilterPopoverOpenChange($event)\"\n              (queryValueChange)=\"queryValueChange.emit($event)\"\n              (queryConditionsChange)=\"queryConditionsChange.emit($event)\"\n              (queryValueSearch)=\"queryValueSearch.emit($event)\"\n              (queryValueRetry)=\"queryValueRetry.emit($event)\"\n              (savedViewSelect)=\"savedViewSelect.emit($event)\"\n              (activeSavedViewIdChange)=\"activeSavedViewIdChange.emit($event)\"\n              (displayModeChange)=\"\n                densityChange.emit(\n                  $event === 'comfortable' ? 'comfortable' : 'compact'\n                )\n              \"\n              (groupByChange)=\"groupByChange.emit($event)\"\n              (sortByChange)=\"sortByChange.emit($event)\"\n              (sortDirectionChange)=\"sortDirectionChange.emit($event)\"\n              (thenByChange)=\"thenByChange.emit($event)\"\n              (thenByDirectionChange)=\"thenByDirectionChange.emit($event)\"\n              (visibleColumnIdsChange)=\"visibleColumnIdsChange.emit($event)\"\n              (pinnedColumnIdsChange)=\"pinnedColumnIdsChange.emit($event)\"\n              [actions]=\"actions\"\n              (actionSelect)=\"actionSelect.emit($event)\"\n            >\n              <ng-content\n                select=\"[filter-bar-controls]\"\n                ngProjectAs=\"[filter-bar-controls]\"\n              />\n              <ng-content\n                select=\"[filter-bar-actions]\"\n                ngProjectAs=\"[filter-bar-actions]\"\n              />\n            </cx-filter-bar>\n          }\n        </div>\n      </div>\n    }\n    <cx-table\n      [scrollInParent]=\"stickyFilterBar()\"\n      [stickyHeaderOffset]=\"headerOffset()\"\n      [columns]=\"visibleColumns$()\"\n      [rows]=\"rows\"\n      [density]=\"density\"\n      [rowActivation]=\"rowActivation\"\n      [showHeaders]=\"showHeaders\"\n      [columnsResizable]=\"columnsResizable\"\n      [columnsReorderable]=\"columnsReorderable\"\n      [stickyHeader]=\"stickyHeader\"\n      [zebra]=\"zebra\"\n      [loading]=\"loading\"\n      [showRowActions]=\"showRowActions\"\n      [rightClickMenu]=\"rightClickMenu\"\n      [sort]=\"sort\"\n      [filterValues]=\"resolvedFilterValues$()\"\n      [emptyState]=\"emptyState\"\n      [emptyStateAction]=\"emptyStateAction\"\n      [noMatchesState]=\"noMatchesState\"\n      [activeRowId]=\"activeRowId\"\n      [selectionMode]=\"selectionMode\"\n      [selectedRowIds]=\"selectedRowIds\"\n      (sortChange)=\"sortChange.emit($event)\"\n      (filterValuesChange)=\"onFilterValuesChange($event)\"\n      (resetTable)=\"resetTable.emit()\"\n      (filterQueryChange)=\"filterQueryChange.emit($event)\"\n      (filterLoadMore)=\"filterLoadMore.emit($event)\"\n      (columnHeaderMenuOpenChange)=\"onColumnHeaderMenuOpenChange($event)\"\n      (columnOrderChange)=\"columnOrderChange.emit($event)\"\n      (columnPinChange)=\"onColumnPinChange($event)\"\n      (columnVisibilityChange)=\"onColumnVisibilityChange($event)\"\n      (activeRowIdChange)=\"activeRowIdChange.emit($event)\"\n      (emptyStateActionSelect)=\"emptyStateActionSelect.emit($event)\"\n      (rowActivate)=\"rowActivate.emit($event)\"\n      (selectedRowIdsChange)=\"selectedRowIdsChange.emit($event)\"\n      (rowMenuItemSelect)=\"rowMenuItemSelect.emit($event)\"\n    >\n      @for (definition of customCells(); track definition) {\n        <ng-template\n          [cxTableCell]=\"definition.cxTableCell\"\n          let-row\n          let-column=\"column\"\n          let-cell=\"cell\"\n        >\n          <ng-container\n            [ngTemplateOutlet]=\"definition.template\"\n            [ngTemplateOutletContext]=\"{\n              $implicit: row,\n              row: row,\n              column: column,\n              cell: cell,\n            }\"\n          />\n        </ng-template>\n      }\n    </cx-table>\n    @if (showPagination) {\n      <div class=\"cx-table-view__footer\">\n        <cx-pagination\n          [page]=\"page\"\n          [pageSizes]=\"pageSizes\"\n          (pageChange)=\"pageChange.emit($event)\"\n        />\n      </div>\n    }\n  </div>\n\n  <cx-action-bar\n    [data]=\"actionBarData\"\n    (deselectAll)=\"actionBarDeselectAll.emit()\"\n    (action)=\"actionBarAction.emit($event)\"\n  />\n</div>\n", styles: [":host{display:block;width:100%}.cx-table-view{display:flex;width:100%;flex-direction:column}@media screen{:host(.cx-table-view-sticky){container-type:inline-size}:host(.cx-table-view-sticky) .cx-table-view__controls{position:sticky;z-index:5;left:0;background-color:var(--surface)}:host(.cx-table-view-sticky) .cx-table-view__footer{position:sticky;left:0}}.cx-table-view__controls{min-width:0;padding-bottom:var(--space-md)}.cx-table-view__summary{position:relative;padding-bottom:var(--space-md)}.cx-table-view__cards,.cx-table-view__strip{transition:opacity var(--motion-fast) var(--ease-out) var(--motion-fast)}.cx-table-view__cards[inert],.cx-table-view__strip[inert]{opacity:0;transition-delay:0s}.cx-table-view__cards{display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 10rem), 1fr));gap:var(--space-md)}.cx-table-view__metric{display:flex;align-items:center;justify-content:space-between;gap:var(--space-sm);color:var(--opacity-high);overflow-wrap:anywhere}.cx-table-view__metric strong{display:block;margin-bottom:var(--space-xs);color:var(--ink);font-size:var(--font-size-title-1);font-variant-numeric:tabular-nums;line-height:var(--line-height-tight)}.cx-table-view__metric cx-icon{flex:none}.cx-table-view__strip{position:absolute;inset:auto 0 0;display:flex;gap:var(--space-sm);overflow-x:auto;padding-block:var(--space-xs)}@container (27rem <= width < 44rem){.cx-table-view__cards{grid-template-columns:repeat(auto-fit, minmax(min(100%, 13rem), 1fr));grid-auto-flow:row;gap:var(--space-sm)}}@container (width < 27rem){.cx-table-view__cards{grid-template-columns:none;grid-auto-columns:minmax(min(100%, 11rem), 1fr);grid-auto-flow:column;overflow-x:auto}}@container (width < 10rem){.cx-table-view__metric cx-icon{display:none}}.cx-table-view__surface--short .cx-table-view__cards{grid-template-columns:none;grid-auto-columns:minmax(min(100%, 11rem), 1fr);grid-auto-flow:column;overflow-x:auto}.cx-table-view__surface--short .cx-table-view__strip{display:none}@media(prefers-reduced-motion: reduce){.cx-table-view__cards,.cx-table-view__strip{transition:none}}.cx-table-view__header{display:flex;min-width:0;flex-wrap:wrap;align-items:center;gap:var(--space-md)}.cx-table-view__heading{margin:0;flex:0 0 auto;color:var(--ink);font-size:var(--font-size-body);font-weight:var(--font-weight-medium);line-height:var(--line-height-body)}.cx-table-view__filters{min-width:0;flex:1 1 24rem}.cx-table-view__header:not(:has(.cx-table-view__heading,.cx-table-view__filters)){display:none}.cx-table-view__surface{min-width:0}.cx-table-view__footer{display:flex;min-width:0;align-items:center;justify-content:flex-end;padding-top:var(--space-lg)}@media print{.cx-table-view__controls:not(:has(.cx-table-view__heading)),.cx-table-view__summary,.cx-table-view__filters,.cx-table-view__footer,.cx-table-view__header:not(:has(.cx-table-view__heading)){display:none}}"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i1.NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "component", type: CxCardComponent, selector: "cx-card", inputs: ["heading", "icon", "iconShape", "mood", "variant", "padding", "borderRadius", "interactive", "href", "target", "rel", "ariaLabel", "menuItems", "expandable", "previewHeight", "tabs", "selectedTabId", "tabsAriaLabel"], outputs: ["menuItemSelect", "pressed", "selectedTabIdChange"] }, { kind: "component", type: CxIconComponent, selector: "cx-icon", inputs: ["icon", "size", "mood", "shape"] }, { kind: "component", type: CxToggleChipComponent, selector: "cx-toggle-chip", inputs: ["text", "size", "ariaLabel", "disabled", "selected"], outputs: ["selectedChange"] }, { kind: "component", type: CxActionBarComponent, selector: "cx-action-bar", inputs: ["data"], outputs: ["deselectAll", "action"] }, { kind: "component", type: CxFilterBarComponent, selector: "cx-filter-bar", inputs: ["queryAriaLabel", "filterSearchAriaLabel", "columnSearchAriaLabel", "mode", "quickFilters", "selectedQuickFilterId", "toggleFilters", "selectedToggleFilterIds", "filters", "filterValues", "showActiveFilters", "queryValue", "queryFields", "queryConditions", "queryToFilterTranslation", "filtersToQueryConditions", "savedViews", "displayMode", "groupByOptions", "groupBy", "sortOptions", "sortBy", "sortDirection", "thenBy", "thenByDirection", "columnOptions", "visibleColumnIds", "pinnedColumnIds", "actions"], outputs: ["modeChange", "selectedQuickFilterIdChange", "selectedToggleFilterIdsChange", "filterValuesChange", "filterQueryChange", "filterLoadMore", "queryValueChange", "queryConditionsChange", "queryValueSearch", "queryValueRetry", "savedViewSelect", "activeSavedViewIdChange", "displayModeChange", "groupByChange", "sortByChange", "sortDirectionChange", "thenByChange", "thenByDirectionChange", "visibleColumnIdsChange", "pinnedColumnIdsChange", "filterPopoverOpenChange", "actionSelect"] }, { kind: "component", type: CxPaginationComponent, selector: "cx-pagination", inputs: ["page", "pageSizes", "totalMode"], outputs: ["pageChange"] }, { kind: "component", type: CxTableComponent, selector: "cx-table", inputs: ["density", "rowActivation", "showHeaders", "columnsResizable", "columnsReorderable", "stickyHeader", "scrollInParent", "stickyHeaderOffset", "zebra", "loading", "showRowActions", "rightClickMenu", "emptyState", "emptyStateAction", "noMatchesState", "selectionMode", "columns", "rows", "activeRowId", "selectedRowIds", "filterValues", "sort"], outputs: ["activeRowIdChange", "emptyStateActionSelect", "selectedRowIdsChange", "rowMenuItemSelect", "rowActivate", "columnOrderChange", "sortChange", "filterValuesChange", "resetTable", "filterQueryChange", "filterLoadMore", "columnHeaderMenuOpenChange", "columnPinChange", "columnVisibilityChange"] }, { kind: "directive", type: CxTableCellDirective, selector: "ng-template[cxTableCell]", inputs: ["cxTableCell"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CxTableViewComponent, decorators: [{
            type: Component,
            args: [{ selector: 'cx-table-view', imports: [CommonModule, CxCardComponent, CxIconComponent, CxToggleChipComponent, CxActionBarComponent, CxFilterBarComponent, CxPaginationComponent, CxTableComponent, CxTableCellDirective], host: { '[class.cx-table-view-sticky]': 'stickyFilterBar()' }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"cx-table-view\">\n  <div #surface class=\"cx-table-view__surface\" [class.cx-table-view__surface--short]=\"shortViewport()\">\n    @if (summaryItems.length || hasHeading || showFilterBar) {\n      <div #controls class=\"cx-table-view__controls\" [style.top.px]=\"controlsOffset()\">\n        @if (summaryItems.length) {\n          <div #summary class=\"cx-table-view__summary\">\n            <div\n              class=\"cx-table-view__cards\"\n              [inert]=\"compactSummary()\"\n              [attr.aria-hidden]=\"compactSummary()\"\n            >\n              @for (item of summaryItems; track item.id) {\n                <cx-card\n                  interactive\n                  padding=\"md\"\n                  [ariaLabel]=\"item.count + ' ' + item.label + (item.selected ? ', clear filter' : '')\"\n                  (pressed)=\"summarySelect.emit(item.id)\"\n                >\n                  <div class=\"cx-table-view__metric\">\n                    <div>\n                      <strong>{{ item.count }}</strong>\n                      <span>{{ item.label }}</span>\n                    </div>\n                    @if (item.selected || item.icon) {\n                      <cx-icon\n                        [icon]=\"item.selected ? 'check' : item.icon\"\n                        [mood]=\"item.selected ? 'primary' : item.mood\"\n                        shape=\"circle-subtle\"\n                        size=\"32\"\n                        aria-hidden=\"true\"\n                      />\n                    }\n                  </div>\n                </cx-card>\n              }\n            </div>\n            @if (stickyFilterBar()) {\n              <div\n                #strip\n                class=\"cx-table-view__strip\"\n                [style.transform]=\"'translateY(' + stripOffset() + 'px)'\"\n                [inert]=\"!compactSummary()\"\n                [attr.aria-hidden]=\"!compactSummary()\"\n              >\n                @for (item of summaryItems; track item.id) {\n                  <cx-toggle-chip\n                    size=\"small\"\n                    [text]=\"item.count + ' ' + item.label\"\n                    [selected]=\"item.selected\"\n                    (selectedChange)=\"summarySelect.emit(item.id)\"\n                  />\n                }\n              </div>\n            }\n          </div>\n        }\n        <div class=\"cx-table-view__header\">\n          @if (hasHeading) {\n            <h2 class=\"cx-table-view__heading\">{{ heading }}</h2>\n          }\n          @if (showFilterBar) {\n            <cx-filter-bar\n              class=\"cx-table-view__filters\"\n              [mode]=\"filterBarMode\"\n              [showActiveFilters]=\"showActiveFilters\"\n              [quickFilters]=\"quickFilters\"\n              [selectedQuickFilterId]=\"selectedQuickFilterId\"\n              [toggleFilters]=\"toggleFilters\"\n              [selectedToggleFilterIds]=\"selectedToggleFilterIds\"\n              [filters]=\"filters$()\"\n              [filterValues]=\"resolvedFilterValues$()\"\n              [queryValue]=\"queryValue\"\n              [queryFields]=\"queryFields\"\n              [queryConditions]=\"queryConditions\"\n              [queryToFilterTranslation]=\"queryToFilterTranslation\"\n              [filtersToQueryConditions]=\"filtersToQueryConditions\"\n              [queryAriaLabel]=\"queryAriaLabel\"\n              [savedViews]=\"savedViews\"\n              [displayMode]=\"density === 'comfortable' ? 'comfortable' : 'compact'\"\n              [groupByOptions]=\"groupByOptions\"\n              [groupBy]=\"groupBy\"\n              [sortOptions]=\"sortOptions\"\n              [sortBy]=\"sortBy\"\n              [sortDirection]=\"sortDirection\"\n              [thenBy]=\"thenBy\"\n              [thenByDirection]=\"thenByDirection\"\n              [columnOptions]=\"columnOptions\"\n              [visibleColumnIds]=\"visibleColumnIds\"\n              [pinnedColumnIds]=\"pinnedColumnIds\"\n              (modeChange)=\"filterBarModeChange.emit($event)\"\n              (selectedQuickFilterIdChange)=\"selectedQuickFilterIdChange.emit($event)\"\n              (selectedToggleFilterIdsChange)=\"\n                selectedToggleFilterIdsChange.emit($event)\n              \"\n              (filterValuesChange)=\"onFilterValuesChange($event)\"\n              (filterQueryChange)=\"filterQueryChange.emit($event)\"\n              (filterLoadMore)=\"filterLoadMore.emit($event)\"\n              (filterPopoverOpenChange)=\"onFilterPopoverOpenChange($event)\"\n              (queryValueChange)=\"queryValueChange.emit($event)\"\n              (queryConditionsChange)=\"queryConditionsChange.emit($event)\"\n              (queryValueSearch)=\"queryValueSearch.emit($event)\"\n              (queryValueRetry)=\"queryValueRetry.emit($event)\"\n              (savedViewSelect)=\"savedViewSelect.emit($event)\"\n              (activeSavedViewIdChange)=\"activeSavedViewIdChange.emit($event)\"\n              (displayModeChange)=\"\n                densityChange.emit(\n                  $event === 'comfortable' ? 'comfortable' : 'compact'\n                )\n              \"\n              (groupByChange)=\"groupByChange.emit($event)\"\n              (sortByChange)=\"sortByChange.emit($event)\"\n              (sortDirectionChange)=\"sortDirectionChange.emit($event)\"\n              (thenByChange)=\"thenByChange.emit($event)\"\n              (thenByDirectionChange)=\"thenByDirectionChange.emit($event)\"\n              (visibleColumnIdsChange)=\"visibleColumnIdsChange.emit($event)\"\n              (pinnedColumnIdsChange)=\"pinnedColumnIdsChange.emit($event)\"\n              [actions]=\"actions\"\n              (actionSelect)=\"actionSelect.emit($event)\"\n            >\n              <ng-content\n                select=\"[filter-bar-controls]\"\n                ngProjectAs=\"[filter-bar-controls]\"\n              />\n              <ng-content\n                select=\"[filter-bar-actions]\"\n                ngProjectAs=\"[filter-bar-actions]\"\n              />\n            </cx-filter-bar>\n          }\n        </div>\n      </div>\n    }\n    <cx-table\n      [scrollInParent]=\"stickyFilterBar()\"\n      [stickyHeaderOffset]=\"headerOffset()\"\n      [columns]=\"visibleColumns$()\"\n      [rows]=\"rows\"\n      [density]=\"density\"\n      [rowActivation]=\"rowActivation\"\n      [showHeaders]=\"showHeaders\"\n      [columnsResizable]=\"columnsResizable\"\n      [columnsReorderable]=\"columnsReorderable\"\n      [stickyHeader]=\"stickyHeader\"\n      [zebra]=\"zebra\"\n      [loading]=\"loading\"\n      [showRowActions]=\"showRowActions\"\n      [rightClickMenu]=\"rightClickMenu\"\n      [sort]=\"sort\"\n      [filterValues]=\"resolvedFilterValues$()\"\n      [emptyState]=\"emptyState\"\n      [emptyStateAction]=\"emptyStateAction\"\n      [noMatchesState]=\"noMatchesState\"\n      [activeRowId]=\"activeRowId\"\n      [selectionMode]=\"selectionMode\"\n      [selectedRowIds]=\"selectedRowIds\"\n      (sortChange)=\"sortChange.emit($event)\"\n      (filterValuesChange)=\"onFilterValuesChange($event)\"\n      (resetTable)=\"resetTable.emit()\"\n      (filterQueryChange)=\"filterQueryChange.emit($event)\"\n      (filterLoadMore)=\"filterLoadMore.emit($event)\"\n      (columnHeaderMenuOpenChange)=\"onColumnHeaderMenuOpenChange($event)\"\n      (columnOrderChange)=\"columnOrderChange.emit($event)\"\n      (columnPinChange)=\"onColumnPinChange($event)\"\n      (columnVisibilityChange)=\"onColumnVisibilityChange($event)\"\n      (activeRowIdChange)=\"activeRowIdChange.emit($event)\"\n      (emptyStateActionSelect)=\"emptyStateActionSelect.emit($event)\"\n      (rowActivate)=\"rowActivate.emit($event)\"\n      (selectedRowIdsChange)=\"selectedRowIdsChange.emit($event)\"\n      (rowMenuItemSelect)=\"rowMenuItemSelect.emit($event)\"\n    >\n      @for (definition of customCells(); track definition) {\n        <ng-template\n          [cxTableCell]=\"definition.cxTableCell\"\n          let-row\n          let-column=\"column\"\n          let-cell=\"cell\"\n        >\n          <ng-container\n            [ngTemplateOutlet]=\"definition.template\"\n            [ngTemplateOutletContext]=\"{\n              $implicit: row,\n              row: row,\n              column: column,\n              cell: cell,\n            }\"\n          />\n        </ng-template>\n      }\n    </cx-table>\n    @if (showPagination) {\n      <div class=\"cx-table-view__footer\">\n        <cx-pagination\n          [page]=\"page\"\n          [pageSizes]=\"pageSizes\"\n          (pageChange)=\"pageChange.emit($event)\"\n        />\n      </div>\n    }\n  </div>\n\n  <cx-action-bar\n    [data]=\"actionBarData\"\n    (deselectAll)=\"actionBarDeselectAll.emit()\"\n    (action)=\"actionBarAction.emit($event)\"\n  />\n</div>\n", styles: [":host{display:block;width:100%}.cx-table-view{display:flex;width:100%;flex-direction:column}@media screen{:host(.cx-table-view-sticky){container-type:inline-size}:host(.cx-table-view-sticky) .cx-table-view__controls{position:sticky;z-index:5;left:0;background-color:var(--surface)}:host(.cx-table-view-sticky) .cx-table-view__footer{position:sticky;left:0}}.cx-table-view__controls{min-width:0;padding-bottom:var(--space-md)}.cx-table-view__summary{position:relative;padding-bottom:var(--space-md)}.cx-table-view__cards,.cx-table-view__strip{transition:opacity var(--motion-fast) var(--ease-out) var(--motion-fast)}.cx-table-view__cards[inert],.cx-table-view__strip[inert]{opacity:0;transition-delay:0s}.cx-table-view__cards{display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 10rem), 1fr));gap:var(--space-md)}.cx-table-view__metric{display:flex;align-items:center;justify-content:space-between;gap:var(--space-sm);color:var(--opacity-high);overflow-wrap:anywhere}.cx-table-view__metric strong{display:block;margin-bottom:var(--space-xs);color:var(--ink);font-size:var(--font-size-title-1);font-variant-numeric:tabular-nums;line-height:var(--line-height-tight)}.cx-table-view__metric cx-icon{flex:none}.cx-table-view__strip{position:absolute;inset:auto 0 0;display:flex;gap:var(--space-sm);overflow-x:auto;padding-block:var(--space-xs)}@container (27rem <= width < 44rem){.cx-table-view__cards{grid-template-columns:repeat(auto-fit, minmax(min(100%, 13rem), 1fr));grid-auto-flow:row;gap:var(--space-sm)}}@container (width < 27rem){.cx-table-view__cards{grid-template-columns:none;grid-auto-columns:minmax(min(100%, 11rem), 1fr);grid-auto-flow:column;overflow-x:auto}}@container (width < 10rem){.cx-table-view__metric cx-icon{display:none}}.cx-table-view__surface--short .cx-table-view__cards{grid-template-columns:none;grid-auto-columns:minmax(min(100%, 11rem), 1fr);grid-auto-flow:column;overflow-x:auto}.cx-table-view__surface--short .cx-table-view__strip{display:none}@media(prefers-reduced-motion: reduce){.cx-table-view__cards,.cx-table-view__strip{transition:none}}.cx-table-view__header{display:flex;min-width:0;flex-wrap:wrap;align-items:center;gap:var(--space-md)}.cx-table-view__heading{margin:0;flex:0 0 auto;color:var(--ink);font-size:var(--font-size-body);font-weight:var(--font-weight-medium);line-height:var(--line-height-body)}.cx-table-view__filters{min-width:0;flex:1 1 24rem}.cx-table-view__header:not(:has(.cx-table-view__heading,.cx-table-view__filters)){display:none}.cx-table-view__surface{min-width:0}.cx-table-view__footer{display:flex;min-width:0;align-items:center;justify-content:flex-end;padding-top:var(--space-lg)}@media print{.cx-table-view__controls:not(:has(.cx-table-view__heading)),.cx-table-view__summary,.cx-table-view__filters,.cx-table-view__footer,.cx-table-view__header:not(:has(.cx-table-view__heading)){display:none}}"] }]
        }], propDecorators: { customCells: [{ type: i0.ContentChildren, args: [i0.forwardRef(() => CxTableCellDirective), { ...{ descendants: true }, isSignal: true }] }], filterBar: [{
                type: ViewChild,
                args: [CxFilterBarComponent]
            }], table: [{
                type: ViewChild,
                args: [CxTableComponent]
            }], surface: [{ type: i0.ViewChild, args: ['surface', { isSignal: true }] }], controls: [{ type: i0.ViewChild, args: ['controls', { isSignal: true }] }], summary: [{ type: i0.ViewChild, args: ['summary', { isSignal: true }] }], strip: [{ type: i0.ViewChild, args: ['strip', { isSignal: true }] }], stickyFilterBar: [{ type: i0.Input, args: [{ isSignal: true, alias: "stickyFilterBar", required: false }] }], stickyAbove: [{ type: i0.Input, args: [{ isSignal: true, alias: "stickyAbove", required: false }] }], summaryItems: [{
                type: Input
            }], summarySelect: [{
                type: Output
            }], heading: [{
                type: Input
            }], showFilterBar: [{
                type: Input
            }], showActiveFilters: [{
                type: Input
            }], filterBarMode: [{
                type: Input
            }], quickFilters: [{
                type: Input
            }], selectedQuickFilterId: [{
                type: Input
            }], toggleFilters: [{
                type: Input
            }], selectedToggleFilterIds: [{
                type: Input
            }], queryValue: [{
                type: Input
            }], queryFields: [{
                type: Input
            }], queryConditions: [{
                type: Input
            }], queryToFilterTranslation: [{
                type: Input
            }], filtersToQueryConditions: [{
                type: Input
            }], queryAriaLabel: [{
                type: Input
            }], savedViews: [{
                type: Input
            }], groupByOptions: [{
                type: Input
            }], groupBy: [{
                type: Input
            }], sortOptions: [{
                type: Input
            }], sortBy: [{
                type: Input
            }], sortDirection: [{
                type: Input
            }], thenBy: [{
                type: Input
            }], thenByDirection: [{
                type: Input
            }], columnOptions: [{
                type: Input
            }], visibleColumnIds: [{
                type: Input
            }], pinnedColumnIds: [{
                type: Input
            }], columns: [{
                type: Input
            }], rows: [{
                type: Input
            }], density: [{
                type: Input
            }], rowActivation: [{
                type: Input
            }], showHeaders: [{
                type: Input
            }], columnsResizable: [{
                type: Input
            }], columnsReorderable: [{
                type: Input
            }], stickyHeader: [{
                type: Input
            }], zebra: [{
                type: Input
            }], loading: [{
                type: Input
            }], showRowActions: [{
                type: Input
            }], rightClickMenu: [{
                type: Input
            }], emptyState: [{
                type: Input
            }], emptyStateAction: [{
                type: Input
            }], noMatchesState: [{
                type: Input
            }], sort: [{
                type: Input
            }], activeRowId: [{
                type: Input
            }], selectionMode: [{
                type: Input
            }], selectedRowIds: [{
                type: Input
            }], paginationMode: [{
                type: Input
            }], page: [{
                type: Input
            }], pageSizes: [{
                type: Input
            }], actionBarData: [{
                type: Input
            }], filterValues: [{
                type: Input
            }], filterBarModeChange: [{
                type: Output
            }], selectedQuickFilterIdChange: [{
                type: Output
            }], selectedToggleFilterIdsChange: [{
                type: Output
            }], filterValuesChange: [{
                type: Output
            }], filterQueryChange: [{
                type: Output
            }], filterLoadMore: [{
                type: Output
            }], queryValueChange: [{
                type: Output
            }], queryConditionsChange: [{
                type: Output
            }], queryValueSearch: [{
                type: Output
            }], queryValueRetry: [{
                type: Output
            }], savedViewSelect: [{
                type: Output
            }], activeSavedViewIdChange: [{
                type: Output
            }], densityChange: [{
                type: Output
            }], groupByChange: [{
                type: Output
            }], sortByChange: [{
                type: Output
            }], sortDirectionChange: [{
                type: Output
            }], thenByChange: [{
                type: Output
            }], thenByDirectionChange: [{
                type: Output
            }], visibleColumnIdsChange: [{
                type: Output
            }], pinnedColumnIdsChange: [{
                type: Output
            }], actions: [{
                type: Input
            }], actionSelect: [{
                type: Output
            }], resetTable: [{
                type: Output
            }], sortChange: [{
                type: Output
            }], columnOrderChange: [{
                type: Output
            }], activeRowIdChange: [{
                type: Output
            }], emptyStateActionSelect: [{
                type: Output
            }], rowActivate: [{
                type: Output
            }], selectedRowIdsChange: [{
                type: Output
            }], rowMenuItemSelect: [{
                type: Output
            }], pageChange: [{
                type: Output
            }], actionBarDeselectAll: [{
                type: Output
            }], actionBarAction: [{
                type: Output
            }] } });
