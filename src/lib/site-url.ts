/**
 * Absolute origin for metadata, the sitemap and Open Graph images.
 * Set NEXT_PUBLIC_SITE_URL to the real domain in production; on Vercel the production
 * domain is picked up automatically. Server-only: not imported by client components.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);
