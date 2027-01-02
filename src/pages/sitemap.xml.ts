import type { APIRoute } from "astro";
import { SanityBlogRepository } from "@data/blog/repository";
import { SanityPortfolioRepository } from "@data/portfolio/repository";
import { SanityStudyCaseRepository } from "@data/study-case/repository";
import { createBlogPresenter } from "@presenters/blog/blog";
import { createPortfolioPresenter } from "@presenters/portfolio/portfolio";
import { normalizeCanonicalUrl } from "@presenters/shared/seo";
import { createStudyCasePresenter } from "@presenters/study-case/study-case";

const STATIC_PUBLIC_PATHS = [
  "/",
  "/about",
  "/experience",
  "/pricing",
  "/study-case",
  "/blog",
  "/contact",
];

/**
 * Generates a static XML sitemap covering all core pages, published portfolio projects,
 * standalone study cases, and editorial blog articles for search engine indexing.
 */
export const GET: APIRoute = async ({ site }) => {
  const siteOrigin = site?.toString().replace(/\/$/, "") ?? "https://nuhptr.vercel.app";

  const portfolioPresenter = createPortfolioPresenter(new SanityPortfolioRepository());
  const studyCasePresenter = createStudyCasePresenter(new SanityStudyCaseRepository());
  const blogPresenter = createBlogPresenter(new SanityBlogRepository());

  const [portfolioIndex, studyCases, blogPosts] = await Promise.all([
    portfolioPresenter.presentIndex(),
    studyCasePresenter.presentStudyCases(),
    blogPresenter.presentPosts(),
  ]);

  const dynamicPaths = [
    ...portfolioIndex.projects.map((project) => `/projects/${project.slug}`),
    ...studyCases.map((studyCase) => `/study-case/${studyCase.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];

  const allUniquePaths = Array.from(new Set([...STATIC_PUBLIC_PATHS, ...dynamicPaths]));
  const lastModifiedDate = new Date().toISOString().split("T")[0];

  const urlEntries = allUniquePaths
    .map((routePath) => {
      const fullUrl = normalizeCanonicalUrl(routePath, siteOrigin);
      const priority =
        routePath === "/" ? "1.0" : routePath.split("/").length === 2 ? "0.8" : "0.7";
      return `  <url>\n    <loc>${fullUrl}</loc>\n    <lastmod>${lastModifiedDate}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

  return new Response(sitemapXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
