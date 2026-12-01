/**
 * Which published pages go in sitemap.xml (2026-12-01).
 * The 50 /fiber-in-<food> pages share one template and Google had not crawled them,
 * so they stay live and indexable but are left out of the sitemap; the /fiber-in-foods
 * hub links to all of them. /privacy and /terms are also left out (no search value).
 */
export const inSitemap = (slug) => !(slug.startsWith('fiber-in-') && slug !== 'fiber-in-foods')
