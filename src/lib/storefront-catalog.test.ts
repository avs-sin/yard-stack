import { describe, expect, it } from 'vitest'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { skuToShopixProduct } from '@/lib/storefront-catalog'

describe('skuToShopixProduct', () => {
  const skus = createCaseflowSeed().skus
  const byId = Object.fromEntries(skus.map(sku => [sku.id, sku]))

  it('maps case cents to dollars and keeps official can images', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuTropicalMango])

    expect(product.id).toBe('sku_tropical_mango')
    expect(product.href).toBe('/store/product/sku_tropical_mango')
    expect(product.price).toBe(52.8)
    expect(product.originalPrice).toBe(52.8)
    expect(product.image).toBe('/images/ecommerce-products/tropical-mango.webp')
    expect(product.category).toBe('Energy Drinks')
    expect(product.isAvailable).toBe(true)
    expect(product.sizes?.[0]?.label).toBe('24-pack')
  })

  it('hides Inactive OG Colada from orderability and marks Scheduled as not orderable', () => {
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuOgColada]).isAvailable).toBe(false)
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuStrawberryWatermelon]).isAvailable).toBe(false)
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuStrawberryWatermelon]).isNew).toBe(true)
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuOriginalGrape]).isAvailable).toBe(false)
  })
})
