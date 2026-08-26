export const VENDOR_PORTAL_TABS = [
  { id: 'overview', label: 'Overview', href: '/vendor' },
  { id: 'catalog', label: 'Catalog', href: '/vendor/catalog' },
  { id: 'orders', label: 'Orders', href: '/vendor/orders' },
  { id: 'account', label: 'Account', href: '/vendor/account' }
] as const

export type VendorPortalTabId = (typeof VENDOR_PORTAL_TABS)[number]['id']

export function getVendorPortalTab(pathname: string): VendorPortalTabId {
  if (pathname.startsWith('/vendor/account') || pathname.startsWith('/customer/')) return 'account'
  if (pathname.startsWith('/vendor/orders')) return 'orders'

  if (
    pathname.startsWith('/vendor/catalog') ||
    pathname.startsWith('/vendor/cart') ||
    pathname.startsWith('/vendor/checkout')
  ) {
    return 'catalog'
  }

  return 'overview'
}

export function isBestHrefMatch(pathname: string, href: string, candidates: string[]): boolean {
  const matches = candidates.filter(candidate =>
    candidate === '/' ? pathname === '/' : pathname === candidate || pathname.startsWith(`${candidate}/`)
  )

  if (matches.length === 0) return false

  const best = matches.reduce((longest, candidate) => (candidate.length >= longest.length ? candidate : longest))

  return best === href
}

export function getNavHrefPrefix(href: string): string {
  if (href.startsWith('/settings')) return '/settings'
  if (href.startsWith('/customer')) return '/customer'

  return href
}

export function isNavHrefActive(pathname: string, href: string, candidates: string[]): boolean {
  return isBestHrefMatch(pathname, getNavHrefPrefix(href), candidates.map(getNavHrefPrefix))
}
