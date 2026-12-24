export const SITE_URL = 'https://www.getfibermaxxing.com'
export const SITE_NAME = 'GetFibermaxxing'
export const DEFAULT_TITLE = 'Fibermaxxing Calculator & Daily Fiber Tracker | GetFibermaxxing'
export const DEFAULT_DESCRIPTION =
  'Free fiber calculator and fibermaxxing tracker. Type what you ate to estimate your daily fiber in grams, with USDA data and U.S. intake targets. No signup.'

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
