/**
 * Client-side presenter helpers for persisting and applying site theme
 * and locale preferences across synchronized desktop and mobile controls.
 */
import {
  INDONESIAN_UI_TRANSLATIONS,
  type SiteLocale,
  type SiteTheme,
} from "@data/shared/translations";

const THEME_STORAGE_KEY = "nuhptr-theme";
const LOCALE_STORAGE_KEY = "nuhptr-locale";

/**
 * Custom DOM event dispatched whenever theme or locale preferences change.
 */
export const PREFERENCES_CHANGED_EVENT = "nuhptr:preferences-changed";

const originalTextNodeCache = new WeakMap<Node, string>();

/**
 * Reads the persisted theme preference from localStorage, falling back to
 * the document dataset or the default light theme.
 */
export function readStoredTheme(): SiteTheme {
  if (typeof window === "undefined") return "light";
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === "dark" || storedTheme === "light") return storedTheme;
  } catch {
    // Ignore storage access failures in restricted browsing contexts.
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/**
 * Applies the selected color theme to the document root, persists it,
 * and notifies all preference toggles to synchronize.
 */
export function applyThemePreference(nextTheme: SiteTheme): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = nextTheme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage write failures in restricted browsing contexts.
  }
  window.dispatchEvent(new CustomEvent(PREFERENCES_CHANGED_EVENT));
}

/**
 * Reads the persisted locale preference from localStorage, defaulting to English.
 */
export function readStoredLocale(): SiteLocale {
  if (typeof window === "undefined") return "en";
  try {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (storedLocale === "id" || storedLocale === "en") return storedLocale;
  } catch {
    // Ignore storage access failures in restricted browsing contexts.
  }
  return "en";
}

/**
 * Applies the selected locale to the document root, translates matching UI
 * text nodes and field placeholders losslessly, and notifies listeners.
 */
export function applyLocalePreference(nextLocale: SiteLocale): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.locale = nextLocale;
  document.documentElement.lang = nextLocale;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
  } catch {
    // Ignore storage write failures in restricted browsing contexts.
  }

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let currentNode = textWalker.nextNode();
  while (currentNode) {
    const parentElement = currentNode.parentElement;
    if (parentElement && !parentElement.closest("script, style, code, pre")) {
      const originalText =
        originalTextNodeCache.get(currentNode) ?? currentNode.nodeValue ?? "";
      const trimmedText = originalText.trim();
      const translatedText = INDONESIAN_UI_TRANSLATIONS[trimmedText.toLowerCase()];
      if (translatedText) {
        if (!originalTextNodeCache.has(currentNode)) {
          originalTextNodeCache.set(currentNode, originalText);
        }
        currentNode.nodeValue =
          nextLocale === "id"
            ? originalText.replace(trimmedText, translatedText)
            : originalText;
      }
    }
    currentNode = textWalker.nextNode();
  }

  const placeholderFields = document.querySelectorAll<
    HTMLInputElement | HTMLTextAreaElement
  >("input[placeholder], textarea[placeholder]");
  for (const fieldElement of placeholderFields) {
    const originalPlaceholder =
      fieldElement.dataset.i18nOrigPlaceholder ?? fieldElement.placeholder;
    const translatedPlaceholder =
      INDONESIAN_UI_TRANSLATIONS[originalPlaceholder.trim().toLowerCase()];
    if (translatedPlaceholder) {
      if (!fieldElement.dataset.i18nOrigPlaceholder) {
        fieldElement.dataset.i18nOrigPlaceholder = originalPlaceholder;
      }
      fieldElement.placeholder =
        nextLocale === "id" ? translatedPlaceholder : originalPlaceholder;
    }
  }

  window.dispatchEvent(new CustomEvent(PREFERENCES_CHANGED_EVENT));
}
