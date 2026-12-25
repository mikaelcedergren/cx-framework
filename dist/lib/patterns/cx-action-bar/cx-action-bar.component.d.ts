import { EventEmitter } from '@angular/core';
import { type CxMenuGroup } from '../../primitives/overlay/cx-menu';
import { type CxIconName } from '../../icons/manifest';
import { type CxButtonMood } from '../../primitives/actions/cx-button';
import * as i0 from "@angular/core";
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
export declare class CxActionBarComponent {
    protected readonly data$: import("@angular/core").WritableSignal<CxActionBarData | undefined>;
    set data(value: CxActionBarData | null | undefined);
    readonly deselectAll: EventEmitter<void>;
    readonly action: EventEmitter<string>;
    private readonly frame;
    private readonly bar;
    private readonly rail;
    private readonly slots;
    private readonly more;
    private readonly limit;
    protected readonly candidates: import("@angular/core").Signal<{
        item: CxActionBarItem;
        startsGroup: boolean;
    }[]>;
    protected readonly visibleCount: import("@angular/core").Signal<number>;
    protected readonly overflow: import("@angular/core").Signal<CxMenuGroup[]>;
    constructor();
    protected onAction(id: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CxActionBarComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CxActionBarComponent, "cx-action-bar", never, { "data": { "alias": "data"; "required": false; }; }, { "deselectAll": "deselectAll"; "action": "action"; }, never, never, true, never>;
}
//# sourceMappingURL=cx-action-bar.component.d.ts.map