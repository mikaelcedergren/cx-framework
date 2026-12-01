import type { CxCookieChoice } from "./cookie-policy";
import * as i0 from "@angular/core";
type Preferences = Partial<CxCookieChoice>;
export declare class CookiePreferences {
    private readonly document;
    private readonly destroyRef;
    private record;
    private timer?;
    private sessionOnly;
    readonly saved: import("@angular/core").WritableSignal<Partial<CxCookieChoice>>;
    readonly ready: import("@angular/core").WritableSignal<boolean>;
    constructor();
    private read;
    private update;
    save(choice: Preferences, expiryDays: number | undefined): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CookiePreferences, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export {};
//# sourceMappingURL=cookie-preferences.d.ts.map