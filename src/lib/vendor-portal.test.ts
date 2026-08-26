import { describe, expect, it } from 'vitest'

import { getVendorPortalTab, isBestHrefMatch, VENDOR_PORTAL_TABS } from '@/lib/vendor-portal'

const hrefs = VENDOR_PORTAL_TABS.map(tab => tab.href)

describe('vendor portal tabs', () => {
  it('keeps the four demo tabs in click order', () => {
    expect(VENDOR_PORTAL_TABS.map(tab => tab.id)).toEqual(['overview', 'catalog', 'orders', 'account'])
  })

  it('maps vendor routes onto the in-page tabs', () => {
    expect(getVendorPortalTab('/vendor')).toBe('overview')
    expect(getVendorPortalTab('/vendor/catalog')).toBe('catalog')
    expect(getVendorPortalTab('/vendor/cart')).toBe('catalog')
    expect(getVendorPortalTab('/vendor/checkout')).toBe('catalog')
    expect(getVendorPortalTab('/vendor/orders')).toBe('orders')
    expect(getVendorPortalTab('/vendor/orders/5434/tracking')).toBe('orders')
    expect(getVendorPortalTab('/vendor/account')).toBe('account')
  })

  it('highlights the most specific header item', () => {
    expect(isBestHrefMatch('/vendor', '/vendor', hrefs)).toBe(true)
    expect(isBestHrefMatch('/vendor/catalog', '/vendor', hrefs)).toBe(false)
    expect(isBestHrefMatch('/vendor/catalog', '/vendor/catalog', hrefs)).toBe(true)
    expect(isBestHrefMatch('/vendor/orders/5434', '/vendor/orders', hrefs)).toBe(true)
  })
})
