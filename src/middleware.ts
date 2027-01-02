import { defineMiddleware } from "astro:middleware";

const BLOCKED_AI_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "CCBot",
  "Bytespider",
  "PerplexityBot",
  "Google-Extended",
];

/**
 * Checks whether an incoming user-agent string matches a blocked AI crawler.
 */
function isBlockedAiCrawler(userAgent: string): boolean {
  const normalizedAgent = userAgent.toLowerCase();
  return BLOCKED_AI_USER_AGENTS.some((blockedAgent) =>
    normalizedAgent.includes(blockedAgent.toLowerCase()),
  );
}

/**
 * Attaches OWASP security headers to every response and blocks AI scrapers on API routes.
 */
export const onRequest = defineMiddleware(async (requestContext, nextHandler) => {
  const requestPath = requestContext.url.pathname;

  if (!requestContext.isPrerendered && requestPath.startsWith("/api/")) {
    const userAgent = requestContext.request.headers.get("user-agent") ?? "";
    if (isBlockedAiCrawler(userAgent)) {
      return new Response("Forbidden", { status: 403 });
    }
  }

  const response = await nextHandler();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://cdn.sanity.io; font-src 'self' data:; connect-src 'self' https://api.web3forms.com https://formspree.io https://*.api.sanity.io https://*.apicdn.sanity.io; frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  );

  return response;
});
