import { DOCUMENT } from "@angular/common";
import {
  afterNextRender,
  DestroyRef,
  Injectable,
  inject,
  signal,
} from "@angular/core";
import type { CxCookieChoice } from "./cookie-policy";

import {
  current,
  KEY,
  PURPOSES,
  type CxCookiePreferenceImport as Stored,
} from "./cookie-migration";

type Preferences = Partial<CxCookieChoice>;
const DAY_MS = 86_400_000;
const MAX_TIMEOUT_MS = 2_147_483_647;

@Injectable({ providedIn: "root" })
export class CookiePreferences {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private record: Stored = {};
  private timer?: number;
  private sessionOnly = false;
  readonly saved = signal<Preferences>({});
  readonly ready = signal(false);

  constructor() {
    afterNextRender(() => {
      const browser = this.document.defaultView!;
      const refresh = () => this.update(this.read());
      const sync = (event: StorageEvent) => {
        if (
          (event.key === KEY || event.key === null) &&
          event.storageArea === browser.localStorage
        )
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

  private read(): Stored {
    if (this.sessionOnly) return this.record;
    let value: string | null;
    try {
      value = this.document.defaultView!.localStorage.getItem(KEY);
    } catch {
      return this.record;
    }
    try {
      return current(JSON.parse(value ?? "{}"), Date.now());
    } catch {
      return {};
    }
  }

  private update(record: Stored): void {
    const now = Date.now();
    this.record = current(record, now);
    const { expiresAt, ...choices } = this.record;
    this.saved.set(choices);
    const browser = this.document.defaultView!;
    browser.clearTimeout(this.timer);
    if (expiresAt) {
      const remaining = Math.min(...Object.values(expiresAt)) - now;
      this.timer = browser.setTimeout(
        () => this.update(this.record),
        Math.min(remaining, MAX_TIMEOUT_MS),
      );
    }
  }

  save(choice: Preferences, expiryDays: number | undefined): void {
    if (
      expiryDays !== undefined &&
      (!Number.isSafeInteger(expiryDays) || expiryDays < 1)
    ) {
      throw new Error(
        "CookieNotice expiryDays must be a positive whole number.",
      );
    }
    const now = Date.now();
    const next = current(this.read(), now);
    for (const purpose of PURPOSES) {
      if (choice[purpose] === undefined) continue;
      next[purpose] = choice[purpose];
      if (expiryDays === undefined) {
        delete next.expiresAt?.[purpose];
      } else {
        (next.expiresAt ??= {})[purpose] = now + expiryDays * DAY_MS;
      }
    }
    this.update(next);
    try {
      this.document.defaultView!.localStorage.setItem(
        KEY,
        JSON.stringify(this.record),
      );
      this.sessionOnly = false;
    } catch {
      // Preserve earlier in-memory decisions if reads work but writes are blocked.
      this.sessionOnly = true;
    }
  }
}
