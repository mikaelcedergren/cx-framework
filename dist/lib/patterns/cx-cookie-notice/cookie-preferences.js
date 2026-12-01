import { DOCUMENT } from "@angular/common";
import { afterNextRender, DestroyRef, Injectable, inject, signal, } from "@angular/core";
import { current, KEY, PURPOSES, } from "./cookie-migration.js";
import * as i0 from "@angular/core";
const DAY_MS = 86_400_000;
const MAX_TIMEOUT_MS = 2_147_483_647;
export class CookiePreferences {
    document = inject(DOCUMENT);
    destroyRef = inject(DestroyRef);
    record = {};
    timer;
    sessionOnly = false;
    saved = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saved" }] : /* istanbul ignore next */ []));
    ready = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ready" }] : /* istanbul ignore next */ []));
    constructor() {
        afterNextRender(() => {
            const browser = this.document.defaultView;
            const refresh = () => this.update(this.read());
            const sync = (event) => {
                if ((event.key === KEY || event.key === null) &&
                    event.storageArea === browser.localStorage)
                    refresh();
            };
            refresh();
            this.ready.set(true);
            browser.addEventListener("storage", sync);
            browser.addEventListener("pageshow", refresh);
            this.document.addEventListener("visibilitychange", refresh);
            this.destroyRef.onDestroy(() => {
                browser.clearTimeout(this.timer);
                browser.removeEventListener("storage", sync);
                browser.removeEventListener("pageshow", refresh);
                this.document.removeEventListener("visibilitychange", refresh);
            });
        });
    }
    read() {
        if (this.sessionOnly)
            return this.record;
        let value;
        try {
            value = this.document.defaultView.localStorage.getItem(KEY);
        }
        catch {
            return this.record;
        }
        try {
            return current(JSON.parse(value ?? "{}"), Date.now());
        }
        catch {
            return {};
        }
    }
    update(record) {
        const now = Date.now();
        this.record = current(record, now);
        const { expiresAt, ...choices } = this.record;
        this.saved.set(choices);
        const browser = this.document.defaultView;
        browser.clearTimeout(this.timer);
        if (expiresAt) {
            const remaining = Math.min(...Object.values(expiresAt)) - now;
            this.timer = browser.setTimeout(() => this.update(this.record), Math.min(remaining, MAX_TIMEOUT_MS));
        }
    }
    save(choice, expiryDays) {
        if (expiryDays !== undefined &&
            (!Number.isSafeInteger(expiryDays) || expiryDays < 1)) {
            throw new Error("CookieNotice expiryDays must be a positive whole number.");
        }
        const now = Date.now();
        const next = current(this.read(), now);
        for (const purpose of PURPOSES) {
            if (choice[purpose] === undefined)
                continue;
            next[purpose] = choice[purpose];
            if (expiryDays === undefined) {
                delete next.expiresAt?.[purpose];
            }
            else {
                (next.expiresAt ??= {})[purpose] = now + expiryDays * DAY_MS;
            }
        }
        this.update(next);
        try {
            this.document.defaultView.localStorage.setItem(KEY, JSON.stringify(this.record));
            this.sessionOnly = false;
        }
        catch {
            // Preserve earlier in-memory decisions if reads work but writes are blocked.
            this.sessionOnly = true;
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CookiePreferences, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CookiePreferences, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.2.2", ngImport: i0, type: CookiePreferences, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }], ctorParameters: () => [] });
