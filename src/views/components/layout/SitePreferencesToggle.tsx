/**
 * Minimalist React island providing Nano Stores-backed EN / ID locale switching
 * and Light / Dark theme toggling across desktop and mobile navigation rails.
 */
import { useStore } from "@nanostores/react";
import {
  initializePreferencesStore,
  localeStore,
  setLocalePreference,
  themeStore,
  toggleThemePreference,
} from "@presenters/shared/preferences";
import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

/**
 * Renders the inline EN / ID language switcher and Light / Dark theme button.
 */
export default function SitePreferencesToggle() {
  const activeLocale = useStore(localeStore);
  const activeTheme = useStore(themeStore);

  useEffect(() => {
    initializePreferencesStore();
  }, []);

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
          onClick={() => setLocalePreference("en")}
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
          onClick={() => setLocalePreference("id")}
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
        onClick={toggleThemePreference}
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
