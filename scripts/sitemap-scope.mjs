/**
 * Indexing scope for published pages.
 * The 50 /fiber-in-<food> pages share one template. Since 2026-12-01 they are left out of
 * the sitemap, and since 2026-12-08 Google gets noindex, follow (Saber), so it judges the
 * site on its distinct core pages first. They stay live and linked from the /fiber-in-foods hub.
 * Since 2026-12-22 the noindex is Google-only (googlebot meta); the general robots meta is
 * index, follow, because Bing's AI answers cite these pages.
 * /privacy and /terms are also left out of the sitemap (no search value).
 * Keep isFoodPage in sync with src/pages/SeoLandingPage.tsx.
 */
export const isFoodPage = (slug) => slug.startsWith('fiber-in-') && slug !== 'fiber-in-foods'
export const inSitemap = (slug) => !isFoodPage(slug)
export const isGoogleNoindex = (slug) => isFoodPage(slug)
