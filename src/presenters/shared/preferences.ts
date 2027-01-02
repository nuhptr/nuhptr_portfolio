/**
 * Nano Stores state management for synchronized theme and locale preferences
 * across desktop, mobile, and interactive React islands.
 */
import type { SiteLocale, SiteTheme } from "@data/shared/translations";
import { atom } from "nanostores";
import { translateDomSubtree } from "./dom-translator";

const THEME_STORAGE_KEY = "nuhptr-theme";
const LOCALE_STORAGE_KEY = "nuhptr-locale";

/** Reactive store holding the active site color theme (defaults strictly to light). */
export const themeStore = atom<SiteTheme>("light");

/** Reactive store holding the active interface locale ("en" | "id"). */
export const localeStore = atom<SiteLocale>("en");

let isStoreInitialized = false;
let activeLocaleObserver: MutationObserver | null = null;

/** Reads persisted storage safely without throwing in restricted contexts. */
function readStorageValue(storageKey: string): string | null {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

/** Persists a preference value safely to localStorage. */
function writeStorageValue(storageKey: string, value: string): void {
  try {
    window.localStorage.setItem(storageKey, value);
  } catch {
    // Ignore storage write failures in restricted browsing contexts.
  }
}

/** Synchronizes DOM translation and dynamic island observation for the active locale. */
function syncDocumentLocale(nextLocale: SiteLocale): void {
  document.documentElement.dataset.locale = nextLocale;
  document.documentElement.lang = nextLocale;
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
}

/** Hydrates both Nano Stores once on client mount from persisted preferences. */
export function initializePreferencesStore(): void {
  if (typeof window === "undefined" || isStoreInitialized) return;
  isStoreInitialized = true;

  const storedTheme = readStorageValue(THEME_STORAGE_KEY);
  const resolvedTheme: SiteTheme = storedTheme === "dark" ? "dark" : "light";
  themeStore.set(resolvedTheme);
  document.documentElement.dataset.theme = resolvedTheme;

  const storedLocale = readStorageValue(LOCALE_STORAGE_KEY);
  const resolvedLocale: SiteLocale = storedLocale === "id" ? "id" : "en";
  localeStore.set(resolvedLocale);
  if (resolvedLocale === "id") {
    syncDocumentLocale("id");
  }
}

/** Updates and persists the active locale across all islands and DOM content. */
export function setLocalePreference(nextLocale: SiteLocale): void {
  localeStore.set(nextLocale);
  if (typeof window === "undefined") return;
  writeStorageValue(LOCALE_STORAGE_KEY, nextLocale);
  syncDocumentLocale(nextLocale);
}

/** Toggles between light and dark color themes and persists the choice. */
export function toggleThemePreference(): void {
  const nextTheme: SiteTheme = themeStore.get() === "dark" ? "light" : "dark";
  themeStore.set(nextTheme);
  if (typeof window === "undefined") return;
  document.documentElement.dataset.theme = nextTheme;
  writeStorageValue(THEME_STORAGE_KEY, nextTheme);
}
