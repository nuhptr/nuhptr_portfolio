/**
 * Shared site preference types and unified English-to-Indonesian translation
 * dictionary composed from domain-scoped modules.
 */
import { EDITORIAL_INDEX_TRANSLATIONS } from "./translations/editorial-index";
import { EXPERIENCE_TRANSLATIONS } from "./translations/experience";
import { HOME_PROFILE_TRANSLATIONS } from "./translations/home-profile";
import { PRICING_EXTRA_TRANSLATIONS } from "./translations/pricing-extras";
import { PRICING_TIER_TRANSLATIONS } from "./translations/pricing-tiers";
import { UI_TRANSLATIONS } from "./translations/ui";

/**
 * Supported interface locales for the portfolio site.
 */
export type SiteLocale = "en" | "id";

/**
 * Supported visual color themes for the portfolio site.
 */
export type SiteTheme = "light" | "dark";

/**
 * Unified lookup dictionary mapping normalized lowercase English copy
 * to natural, professional Indonesian equivalents.
 */
export const INDONESIAN_UI_TRANSLATIONS: Readonly<Record<string, string>> = {
  ...UI_TRANSLATIONS,
  ...HOME_PROFILE_TRANSLATIONS,
  ...EXPERIENCE_TRANSLATIONS,
  ...EDITORIAL_INDEX_TRANSLATIONS,
  ...PRICING_TIER_TRANSLATIONS,
  ...PRICING_EXTRA_TRANSLATIONS,
};
