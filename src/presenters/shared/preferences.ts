/**
 * Client-side presenter helpers for persisting and applying site theme
 * and locale preferences across synchronized desktop, mobile, and React islands.
 */
import type { SiteLocale, SiteTheme } from "@data/shared/translations";
import { translateDomSubtree } from "./dom-translator";

const THEME_STORAGE_KEY = "nuhptr-theme";
const LOCALE_STORAGE_KEY = "nuhptr-locale";

/** Custom DOM event dispatched whenever theme or locale preferences change. */
export const PREFERENCES_CHANGED_EVENT = "nuhptr:preferences-changed";

let activeLocaleObserver: MutationObserver | null = null;

/** Reads the persisted theme preference, defaulting strictly to light mode. */
export function readStoredTheme(): SiteTheme {
  if (typeof window === "undefined") return "light";
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === "dark" || storedTheme === "light") return storedTheme;
  } catch {
    // Ignore restricted storage access.
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Applies and persists the selected color theme across all preference toggles. */
export function applyThemePreference(nextTheme: SiteTheme): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = nextTheme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore restricted storage writes.
  }
  window.dispatchEvent(new CustomEvent(PREFERENCES_CHANGED_EVENT));
}

/** Reads the persisted locale preference from localStorage, defaulting to English. */
export function readStoredLocale(): SiteLocale {
  if (typeof window === "undefined") return "en";
  try {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (storedLocale === "id" || storedLocale === "en") return storedLocale;
  } catch {
    // Ignore restricted storage access.
  }
  return "en";
}

/** Applies the selected locale, auto-syncing dynamically rendered React islands. */
export function applyLocalePreference(nextLocale: SiteLocale): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.locale = nextLocale;
  document.documentElement.lang = nextLocale;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
  } catch {
    // Ignore restricted storage writes.
  }

  activeLocaleObserver?.disconnect();
  activeLocaleObserver = null;
  translateDomSubtree(document.body, nextLocale);

  if (nextLocale === "id") {
    activeLocaleObserver = new MutationObserver((mutationList) => {
      for (const mutationRecord of mutationList) {
        for (const addedNode of mutationRecord.addedNodes) {
          translateDomSubtree(addedNode, "id");
        }
      }
    });
    activeLocaleObserver.observe(document.body, { childList: true, subtree: true });
  }

  window.dispatchEvent(new CustomEvent(PREFERENCES_CHANGED_EVENT));
}
