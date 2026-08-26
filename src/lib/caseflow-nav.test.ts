import { describe, expect, it } from 'vitest'

import { getNavigationForRole } from '@/lib/caseflow-nav'

function hrefs(role: Parameters<typeof getNavigationForRole>[0]) {
  return getNavigationForRole(role).flatMap(section => [
    ...(section.href ? [section.href] : []),
    ...((section.items ?? []).flatMap(item => ('href' in item && item.href ? [item.href] : [])))
  ])
}

describe('portal menus list live Caseflow routes only', () => {
  it('keeps distributor to dashboard, products list, and orders list', () => {
    expect(hrefs('distributor')).toEqual(['/distributor', '/distributor/products', '/distributor/orders'])
  })

  it('keeps manufacturer to dashboard, products list, and purchase-order list', () => {
    expect(hrefs('manufacturer')).toEqual([
      '/manufacturer',
      '/manufacturer/products',
      '/manufacturer/purchase-orders'
    ])
  })

  it('does not hardcode leftover Shopix or sample order ids in any portal menu', () => {
    for (const role of ['distributor', 'vendor', 'manufacturer', 'store', null] as const) {
      const joined = hrefs(role).join(' ')

      expect(joined).not.toMatch(/5434/)
      expect(joined).not.toContain('/customer/')
      expect(joined).not.toContain('/vendor/list')
      expect(joined).not.toContain('/products/add')
      expect(joined).not.toContain('/settings/')
    }
  })

  it('includes Store on the homepage picker', () => {
    expect(hrefs(null)).toEqual(['/distributor', '/vendor', '/manufacturer', '/store'])
  })
})
