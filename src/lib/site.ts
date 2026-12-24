export const SITE_URL = 'https://www.getfibermaxxing.com'
export const SITE_NAME = 'GetFibermaxxing'
export const DEFAULT_TITLE = 'Fiber Calculator: Add Up Your Daily Fiber | GetFibermaxxing'
export const DEFAULT_DESCRIPTION =
  'Free fiber calculator: type what you ate and see your total grams against your daily target. 4,044 USDA foods, editable portions, no signup.'

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
