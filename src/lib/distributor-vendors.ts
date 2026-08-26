export const DISTRIBUTOR_VENDORS_HREF = '/distributor/vendors'
export const DISTRIBUTOR_VENDOR_FIXTURE_ID = 1001

export type DistributorVendorAccountTabId = 'overview' | 'security' | 'billing' | 'notifications'

export function vendorAccountHref(id: string | number, tab: DistributorVendorAccountTabId = 'overview') {
  const base = `${DISTRIBUTOR_VENDORS_HREF}/${id}`

  if (tab === 'overview') return base

  return `${base}/${tab}`
}

export function getDistributorVendorAccountTab(pathname: string): DistributorVendorAccountTabId {
  if (pathname.includes('/security')) return 'security'
  if (pathname.includes('/billing')) return 'billing'
  if (pathname.includes('/notifications')) return 'notifications'

  return 'overview'
}
