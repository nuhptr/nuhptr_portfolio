import type { NavigationColumn } from "@models/portfolio.model";
import { X } from "lucide-react";
import { useEffect } from "react";

interface MobileNavDrawerProperties {
  brandName: string;
  isOpen: boolean;
  columns: NavigationColumn[];
  onClose: () => void;
  onSelectTab?: (target: "projects" | "collections") => void;
}

const IS_DEVELOPMENT = import.meta.env.DEV;

/**
 * Smooth slide-over mobile navigation drawer with Escape dismissal and dev-only Studio link.
 */
export function MobileNavDrawer({
  brandName,
  isOpen,
  columns,
  onClose,
  onSelectTab,
}: MobileNavDrawerProperties) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (label: string) => {
    if (label === "Projects") onSelectTab?.("projects");
    onClose();
  };

  return (
    <div
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px] transition-opacity duration-300 ease-out ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        onClick={(clickEvent) => clickEvent.stopPropagation()}
        className={`bg-canvas flex h-full w-full max-w-xs flex-col justify-between p-6 shadow-xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-10">
            <span className="tracking-heading text-sm font-bold uppercase">
              {brandName}
            </span>
            <button
              type="button"
              onClick={onClose}
              tabIndex={isOpen ? 0 : -1}
              aria-label="Close navigation menu"
              className="text-ink inline-flex size-8 items-center justify-center transition-opacity hover:opacity-60"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex flex-col gap-5">
            {columns
              .flatMap((column) => column.items)
              .map((linkItem) => (
                <a
                  key={linkItem.label}
                  href={linkItem.href}
                  tabIndex={isOpen ? 0 : -1}
                  target={linkItem.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    linkItem.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  onClick={() => handleLinkClick(linkItem.label)}
                  className="tracking-heading text-ink text-2xl font-normal transition-opacity hover:opacity-60"
                >
                  {linkItem.label}
                </a>
              ))}
          </nav>
        </div>
        {IS_DEVELOPMENT && (
          <a
            href="/studio"
            tabIndex={isOpen ? 0 : -1}
            className="text-ink-muted hover:text-ink font-mono text-xs tracking-wider uppercase"
          >
            Open Sanity Studio
          </a>
        )}
      </div>
    </div>
  );
}
