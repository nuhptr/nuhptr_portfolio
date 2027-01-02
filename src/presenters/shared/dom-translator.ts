/**
 * Lossless DOM text-node and placeholder translator powered by the unified
 * Indonesian dictionary and dynamic count-phrase formatting.
 */
import { INDONESIAN_UI_TRANSLATIONS, type SiteLocale } from "@data/shared/translations";

const originalTextNodeCache = new WeakMap<Node, string>();

/**
 * Resolves an English phrase to Indonesian via exact dictionary lookup or
 * dynamic numeric count patterns (e.g. "12 works" -> "12 karya").
 */
function resolveIndonesianText(trimmedText: string): string | undefined {
  const normalizedKey = trimmedText.replace(/\s+/g, " ").toLowerCase();
  const exactMatch = INDONESIAN_UI_TRANSLATIONS[normalizedKey];
  if (exactMatch) return exactMatch;

  const countMatch =
    /^(\d+)\s+(works?|projects?|roles?|articles?|case\s+stud(?:y|ies)|stud(?:y|ies))$/i.exec(
      normalizedKey,
    );
  if (!countMatch) return undefined;

  const rawUnit = countMatch[2].toLowerCase();
  const countUnit = rawUnit.startsWith("work")
    ? "karya"
    : rawUnit.startsWith("project")
      ? "proyek"
      : rawUnit.startsWith("article")
        ? "artikel"
        : rawUnit.includes("stud")
          ? "studi kasus"
          : "peran";
  return `${countMatch[1]} ${countUnit}`;
}

/**
 * Applies the selected locale to all eligible text nodes and field placeholders
 * inside the target DOM subtree while caching original English strings.
 */
export function translateDomSubtree(rootElement: Node, nextLocale: SiteLocale): void {
  const textWalker = document.createTreeWalker(rootElement, NodeFilter.SHOW_TEXT);
  let currentNode = textWalker.nextNode();
  while (currentNode) {
    const parentElement = currentNode.parentElement;
    if (parentElement && !parentElement.closest("script, style, code, pre")) {
      const originalText =
        originalTextNodeCache.get(currentNode) ?? currentNode.nodeValue ?? "";
      const trimmedText = originalText.trim();
      const translatedText = trimmedText ? resolveIndonesianText(trimmedText) : undefined;
      if (translatedText) {
        if (!originalTextNodeCache.has(currentNode)) {
          originalTextNodeCache.set(currentNode, originalText);
        }
        const nextValue =
          nextLocale === "id"
            ? originalText.replace(trimmedText, translatedText)
            : originalText;
        if (currentNode.nodeValue !== nextValue) currentNode.nodeValue = nextValue;
      }
    }
    currentNode = textWalker.nextNode();
  }

  if (!(rootElement instanceof Element)) return;
  const placeholderFields = rootElement.querySelectorAll<
    HTMLInputElement | HTMLTextAreaElement
  >("input[placeholder], textarea[placeholder]");
  for (const fieldElement of placeholderFields) {
    const originalPlaceholder =
      fieldElement.dataset.i18nOrigPlaceholder ?? fieldElement.placeholder;
    const translatedPlaceholder = resolveIndonesianText(originalPlaceholder.trim());
    if (translatedPlaceholder) {
      fieldElement.dataset.i18nOrigPlaceholder = originalPlaceholder;
      fieldElement.placeholder =
        nextLocale === "id" ? translatedPlaceholder : originalPlaceholder;
    }
  }
}
