import * as i0 from "@angular/core";
export type CxSidebarLayoutPlacement = "start" | "end";
export type CxSidebarLayoutMobilePlacement = "before" | "after";
export declare class CxSidebarLayoutComponent {
    /** Size the wide sidebar to its contents within the layout's bounds. */
    fitContent: boolean;
    /** Show the separator between the two regions in either orientation. */
    divider: boolean;
    private placementValue;
    private mobilePlacementValue;
    /** Sidebar position in narrow layouts and the document reading order. */
    set mobilePlacement(value: CxSidebarLayoutMobilePlacement);
    get mobilePlacement(): CxSidebarLayoutMobilePlacement;
    /** Side occupied by the sidebar on wide layouts. */
    set placement(value: CxSidebarLayoutPlacement);
    get placement(): CxSidebarLayoutPlacement;
    static ɵfac: i0.ɵɵFactoryDeclaration<CxSidebarLayoutComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CxSidebarLayoutComponent, "cx-sidebar-layout", never, { "fitContent": { "alias": "fitContent"; "required": false; }; "divider": { "alias": "divider"; "required": false; }; "mobilePlacement": { "alias": "mobilePlacement"; "required": false; }; "placement": { "alias": "placement"; "required": false; }; }, {}, never, ["[sidebar]", "*"], true, never>;
    static ngAcceptInputType_fitContent: unknown;
    static ngAcceptInputType_divider: unknown;
}
//# sourceMappingURL=cx-sidebar-layout.component.d.ts.map