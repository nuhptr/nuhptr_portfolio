import type { NavigationColumn, PortfolioTab } from "@models/portfolio.model";
import { useState } from "react";
import { MobileNavDrawer } from "./MobileNavDrawer";

interface SiteHeaderProperties {
  brandName: string;
  columns: NavigationColumn[];
  activePath?: string;
  activeTab?: PortfolioTab;
  onSelectTab?: (nextTab: PortfolioTab) => void;
}

/**
 * Populous-inspired minimalist header with a brand wordmark, two-column desktop nav, and mobile menu toggle.
 */
export function SiteHeader({
  brandName,
  columns,
  activePath = "/",
  activeTab,
  onSelectTab,
}: SiteHeaderProperties) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleLinkClick = (label: string) => {
    if (!onSelectTab) return;
    if (label === "Projects") onSelectTab("projects");
  };

  const isLinkActive = (label: string, href: string): boolean => {
    if (activeTab && activePath === "/" && label === "Projects") {
      return activeTab === "projects";
    }
    return href === activePath;
  };

  return (
    <>
      <header className="w-full px-5 pt-6 pb-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-12">
          <a
            href="/"
            className="tracking-heading text-ink text-sm font-bold uppercase md:col-span-6"
          >
            {brandName || "Portfolio"}
          </a>
          <nav
            aria-label="Primary navigation"
            className="hidden grid-cols-2 gap-x-8 md:col-span-6 md:grid"
          >
            {columns.map((column) => (
              <ul key={column.identifier} className="space-y-0.5 text-xs leading-5">
                {column.items.map((linkItem) => (
                  <li key={linkItem.label}>
                    <a
                      href={linkItem.href}
                      target={linkItem.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        linkItem.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={() => handleLinkClick(linkItem.label)}
                      className={`text-ink transition-opacity hover:opacity-60 ${
                        isLinkActive(linkItem.label, linkItem.href)
                          ? "underline underline-offset-4"
                          : ""
                      }`}
                    >
                      {linkItem.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
          <div className="flex justify-end md:hidden">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="group flex size-6 flex-col items-end justify-center gap-1.5"
            >
              <span className="bg-ink block h-px w-5 transition-opacity group-hover:opacity-60" />
              <span className="bg-ink block h-px w-5 transition-opacity group-hover:opacity-60" />
            </button>
          </div>
        </div>
      </header>
      <MobileNavDrawer
        brandName={brandName || "Portfolio"}
        isOpen={isDrawerOpen}
        columns={columns}
        onClose={() => setIsDrawerOpen(false)}
        onSelectTab={onSelectTab}
      />
    </>
  );
}
