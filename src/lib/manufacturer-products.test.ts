import { describe, expect, it } from 'vitest'

import { getManufacturerProductTab, MANUFACTURER_PRODUCT_TABS } from '@/lib/manufacturer-products'

describe('manufacturer product tabs', () => {
  it('keeps list, add, and categories in click order', () => {
    expect(MANUFACTURER_PRODUCT_TABS.map(tab => tab.id)).toEqual(['list', 'add', 'categories'])
    expect(MANUFACTURER_PRODUCT_TABS.map(tab => tab.href)).toEqual([
      '/manufacturer/products',
      '/manufacturer/products/add',
      '/manufacturer/products/categories'
    ])
  })

  it('maps product routes onto the in-page tabs', () => {
    expect(getManufacturerProductTab('/manufacturer/products')).toBe('list')
    expect(getManufacturerProductTab('/manufacturer/products/add')).toBe('add')
    expect(getManufacturerProductTab('/manufacturer/products/categories')).toBe('categories')
  })
})
