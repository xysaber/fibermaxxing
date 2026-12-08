/**
 * Indexing scope for published pages.
 * The 50 /fiber-in-<food> pages share one template. Since 2026-12-01 they are left out of
 * the sitemap, and since 2026-12-08 they are noindex, follow (Saber), so Google judges the
 * site on its distinct core pages first. They stay live and linked from the /fiber-in-foods hub.
 * /privacy and /terms are also left out of the sitemap (no search value).
 * Keep isFoodPage in sync with src/pages/SeoLandingPage.tsx.
 */
export const isFoodPage = (slug) => slug.startsWith('fiber-in-') && slug !== 'fiber-in-foods'
export const inSitemap = (slug) => !isFoodPage(slug)
export const isNoindex = (slug) => isFoodPage(slug)
