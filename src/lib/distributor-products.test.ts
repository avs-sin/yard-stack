import { describe, expect, it } from 'vitest'

import { DISTRIBUTOR_PRODUCT_TABS, getDistributorProductTab, getProductAddHref } from '@/lib/distributor-products'

describe('distributor product tabs', () => {
  it('keeps list, add, and categories in click order', () => {
    expect(DISTRIBUTOR_PRODUCT_TABS.map(tab => tab.id)).toEqual(['list', 'add', 'categories'])
    expect(DISTRIBUTOR_PRODUCT_TABS.map(tab => tab.href)).toEqual([
      '/distributor/products',
      '/distributor/products/add',
      '/distributor/products/categories'
    ])
  })

  it('maps product routes onto the in-page tabs', () => {
    expect(getDistributorProductTab('/distributor/products')).toBe('list')
    expect(getDistributorProductTab('/distributor/products/add')).toBe('add')
    expect(getDistributorProductTab('/distributor/products/categories')).toBe('categories')
  })

  it('sends each role to its own tabbed add-product page', () => {
    expect(getProductAddHref('manufacturer')).toBe('/manufacturer/products/add')
    expect(getProductAddHref('distributor')).toBe('/distributor/products/add')
  })
})
