import { describe, expect, it } from 'vitest'

import { getVendorPortalTab, isBestHrefMatch, isNavHrefActive, VENDOR_PORTAL_TABS } from '@/lib/vendor-portal'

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

const distributorHrefs = [
  '/distributor',
  '/distributor/products',
  '/distributor/orders',
  '/distributor/vendors',
  '/distributor/manufacturers',
  '/settings/store'
]

describe('distributor one-tap header highlight', () => {
  it('keeps Settings, Vendors, and Manufacturers active on sibling pages', () => {
    expect(isNavHrefActive('/settings/payments', '/settings/store', distributorHrefs)).toBe(true)
    expect(isNavHrefActive('/distributor/vendors/1001', '/distributor/vendors', distributorHrefs)).toBe(true)
    expect(isNavHrefActive('/distributor/vendors/1001/security', '/distributor/vendors', distributorHrefs)).toBe(true)
    expect(isNavHrefActive('/customer/overview', '/distributor/vendors', distributorHrefs)).toBe(false)
    expect(isNavHrefActive('/distributor/orders/5434', '/distributor/orders', distributorHrefs)).toBe(true)
    expect(isNavHrefActive('/distributor/manufacturers/1', '/distributor/manufacturers', distributorHrefs)).toBe(true)
    expect(isNavHrefActive('/distributor/products', '/distributor', distributorHrefs)).toBe(false)
  })
})

const manufacturerHrefs = [
  '/manufacturer',
  '/manufacturer/products',
  '/manufacturer/purchase-orders',
  '/settings/shipping',
  '/settings/locations',
  '/settings/store'
]

describe('manufacturer one-tap header highlight', () => {
  it('keeps Products and Purchase Orders active on nested pages', () => {
    expect(isNavHrefActive('/manufacturer/products/add', '/manufacturer/products', manufacturerHrefs)).toBe(true)
    expect(isNavHrefActive('/manufacturer/products/categories', '/manufacturer/products', manufacturerHrefs)).toBe(true)
    expect(isNavHrefActive('/manufacturer/purchase-orders/5434-GHOST', '/manufacturer/purchase-orders', manufacturerHrefs)).toBe(true)
    expect(isNavHrefActive('/manufacturer/products', '/manufacturer', manufacturerHrefs)).toBe(false)
  })
})
