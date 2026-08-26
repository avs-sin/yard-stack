import { describe, expect, it } from 'vitest'

import { getNavigationForRole } from '@/lib/caseflow-nav'

describe('distributor navigation', () => {
  it('sends every section to a destination in one tap instead of a dropdown', () => {
    const nav = getNavigationForRole('distributor').map(item => ({
      title: item.title,
      href: item.href,
      hasItems: Boolean(item.items)
    }))

    expect(nav).toEqual([
      { title: 'Dashboard', href: '/distributor', hasItems: false },
      { title: 'Products', href: '/distributor/products', hasItems: false },
      { title: 'Orders', href: '/distributor/orders', hasItems: false },
      { title: 'Vendors', href: '/distributor/vendors', hasItems: false },
      { title: 'Manufacturers', href: '/distributor/manufacturers', hasItems: false },
      { title: 'Settings', href: '/settings/store', hasItems: false }
    ])
  })
})

describe('manufacturer navigation', () => {
  it('sends every section to a destination in one tap instead of a dropdown', () => {
    const nav = getNavigationForRole('manufacturer').map(item => ({
      title: item.title,
      href: item.href,
      hasItems: Boolean(item.items)
    }))

    expect(nav).toEqual([
      { title: 'Dashboard', href: '/manufacturer', hasItems: false },
      { title: 'Products', href: '/manufacturer/products', hasItems: false },
      { title: 'Purchase Orders', href: '/manufacturer/purchase-orders', hasItems: false },
      { title: 'Shipping & Delivery', href: '/settings/shipping', hasItems: false },
      { title: 'Locations', href: '/settings/locations', hasItems: false },
      { title: 'Company', href: '/settings/store', hasItems: false }
    ])
  })
})
