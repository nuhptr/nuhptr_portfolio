/**
 * Minimalist Swiss editorial hamburger menu island for mobile viewports (< lg),
 * rendering a clean Menu/Close trigger and full-width vertical navigation drawer.
 */
import type { NavigationLinkItem } from "@models/portfolio/portfolio";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Presentation props for the mobile hamburger menu island.
 */
interface EditorialMobileMenuProperties {
  readonly navigationLinks: readonly NavigationLinkItem[];
  readonly activePath: string;
}

/**
 * Renders the mobile hamburger toggle button and collapsible vertical navigation panel.
 */
export default function EditorialMobileMenu({
  navigationLinks,
  activePath,
}: EditorialMobileMenuProperties) {
  const [isOpen, setIsOpen] = useState(false);
  const menuWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (pointerEvent: MouseEvent) => {
      if (
        menuWrapperRef.current &&
        !menuWrapperRef.current.contains(pointerEvent.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuWrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((previousState) => !previousState)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-editorial-nav"
        className="text-ink-muted hover:text-ink inline-flex size-8 cursor-pointer items-center justify-center transition-colors"
      >
        {isOpen ? (
          <X className="size-4" aria-hidden="true" />
        ) : (
          <Menu className="size-4" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <nav
          id="mobile-editorial-nav"
          aria-label="Mobile navigation"
          className="border-hairline bg-canvas absolute top-full right-0 z-40 mt-2 w-56 border py-2"
        >
          <ul className="divide-hairline/50 divide-y">
            {navigationLinks.map((linkItem) => {
              const isActive = linkItem.href === activePath;
              return (
                <li key={linkItem.href}>
                  <a
                    href={linkItem.href}
                    onClick={() => setIsOpen(false)}
                    className={
                      isActive
                        ? "text-ink block px-4 py-2.5 text-xs font-medium underline underline-offset-4"
                        : "text-ink-muted hover:bg-row-hover/60 hover:text-ink block px-4 py-2.5 text-xs transition-colors"
                    }
                  >
                    {linkItem.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
