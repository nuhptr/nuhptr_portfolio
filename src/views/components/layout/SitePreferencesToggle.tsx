/**
 * Minimalist React island providing synchronized EN / ID locale switching
 * and Light / Dark theme toggling across desktop and mobile navigation rails.
 */
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import type { SiteLocale, SiteTheme } from "@data/shared/translations";
import {
  PREFERENCES_CHANGED_EVENT,
  applyLocalePreference,
  applyThemePreference,
  readStoredLocale,
  readStoredTheme,
} from "@presenters/shared/preferences";

/**
 * Renders the inline EN / ID language switcher and Light / Dark theme button.
 */
export default function SitePreferencesToggle() {
  const [activeLocale, setActiveLocale] = useState<SiteLocale>("en");
  const [activeTheme, setActiveTheme] = useState<SiteTheme>("light");

  useEffect(() => {
    const syncPreferences = () => {
      setActiveTheme(readStoredTheme());
      setActiveLocale(readStoredLocale());
    };

    const initialLocale = readStoredLocale();
    setActiveTheme(readStoredTheme());
    setActiveLocale(initialLocale);
    if (initialLocale === "id") {
      applyLocalePreference("id");
    }

    window.addEventListener(PREFERENCES_CHANGED_EVENT, syncPreferences);
    return () => {
      window.removeEventListener(PREFERENCES_CHANGED_EVENT, syncPreferences);
    };
  }, []);

  const handleLocaleChange = (nextLocale: SiteLocale) => {
    setActiveLocale(nextLocale);
    applyLocalePreference(nextLocale);
  };

  const handleThemeToggle = () => {
    const nextTheme: SiteTheme = activeTheme === "dark" ? "light" : "dark";
    setActiveTheme(nextTheme);
    applyThemePreference(nextTheme);
  };

  const activeLocaleClass = "font-medium text-ink uppercase underline underline-offset-4";
  const inactiveLocaleClass = "text-ink-muted uppercase transition-colors hover:text-ink";

  return (
    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase">
      <div
        className="inline-flex items-center gap-1.5"
        role="group"
        aria-label="Language switcher"
      >
        <button
          type="button"
          onClick={() => handleLocaleChange("en")}
          aria-pressed={activeLocale === "en"}
          className={`cursor-pointer ${
            activeLocale === "en" ? activeLocaleClass : inactiveLocaleClass
          }`}
        >
          EN
        </button>
        <span aria-hidden="true" className="text-ink-subtle">
          /
        </span>
        <button
          type="button"
          onClick={() => handleLocaleChange("id")}
          aria-pressed={activeLocale === "id"}
          className={`cursor-pointer ${
            activeLocale === "id" ? activeLocaleClass : inactiveLocaleClass
          }`}
        >
          ID
        </button>
      </div>

      <span aria-hidden="true" className="text-ink-subtle">
        |
      </span>

      <button
        type="button"
        onClick={handleThemeToggle}
        aria-label={
          activeTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
        className="text-ink-muted hover:text-ink inline-flex cursor-pointer items-center transition-colors"
      >
        {activeTheme === "dark" ? (
          <Sun className="size-3.5" />
        ) : (
          <Moon className="size-3.5" />
        )}
      </button>
    </div>
  );
}
