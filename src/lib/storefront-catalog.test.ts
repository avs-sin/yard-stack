import { describe, expect, it } from 'vitest'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { skuToShopixProduct } from '@/lib/storefront-catalog'

describe('skuToShopixProduct', () => {
  const skus = createCaseflowSeed().skus
  const byId = Object.fromEntries(skus.map(sku => [sku.id, sku]))

  it('maps case cents to dollars and prefers a wholesale case photo when one exists', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuTropicalMango])

    expect(product.id).toBe('sku_tropical_mango')
    expect(product.href).toBe('/store/product/sku_tropical_mango')
    expect(product.price).toBe(52.8)
    expect(product.originalPrice).toBe(52.8)
    expect(product.image).toBe('/images/ecommerce-products/tropical-mango-case.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/tropical-mango-case.webp',
      '/images/ecommerce-products/tropical-mango.webp'
    ])
    expect(product.category).toBe('Energy Drinks')
    expect(product.isAvailable).toBe(true)
    expect(product.sizes?.[0]?.label).toBe('24-pack')
  })

  it('prefers the Original Grape OG wholesale case photo when one exists', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuOriginalGrape])

    expect(product.image).toBe('/images/ecommerce-products/original-grape-og-case.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/original-grape-og-case.webp',
      '/images/ecommerce-products/original-grape-og.webp'
    ])
  })

  it('prefers the Orange Cream wholesale case photo when one exists', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuOrangeCream])

    expect(product.image).toBe('/images/ecommerce-products/orange-cream-case.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/orange-cream-case.webp',
      '/images/ecommerce-products/orange-cream.webp'
    ])
  })

  it('prefers the Welch’s Grape wholesale case photo when one exists', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuWelchGrape])

    expect(product.image).toBe('/images/ecommerce-products/welchs-grape-case.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/welchs-grape-case.webp',
      '/images/ecommerce-products/welchs-grape.webp'
    ])
  })

  it('uses the OG Colada wholesale case photo when skuToShopixProduct is called', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuOgColada])

    expect(product.image).toBe('/images/ecommerce-products/og-colada-case.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/og-colada-case.webp',
      '/images/ecommerce-products/og-colada.webp'
    ])
    expect(product.isAvailable).toBe(false)
  })

  it('uses the Strawberry Watermelon wholesale case photo when skuToShopixProduct is called', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuStrawberryWatermelon])

    expect(product.image).toBe('/images/ecommerce-products/strawberry-watermelon-case.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/strawberry-watermelon-case.webp',
      '/images/ecommerce-products/strawberry-watermelon.webp'
    ])
    expect(product.isAvailable).toBe(false)
    expect(product.isNew).toBe(true)
  })

  it('uses the high-quality Espresso Martini Mix studio hero and keeps the official shot in the gallery', () => {
    const product = skuToShopixProduct(byId[CASEFLOW_IDS.skuLavaEspressoMartini])

    expect(product.image).toBe('/images/ecommerce-products/lava-espresso-martini-studio.webp')
    expect(product.images).toEqual([
      '/images/ecommerce-products/lava-espresso-martini-studio.webp',
      '/images/ecommerce-products/lava-espresso-martini.webp'
    ])
  })

  it('keeps LAVA and Seven Giants on their own shop categories', () => {
    const mixer = skuToShopixProduct(byId[CASEFLOW_IDS.skuLavaSpicyJalapeno])
    const syrup = skuToShopixProduct(byId[CASEFLOW_IDS.skuLavaSimpleSyrup])
    const spirit = skuToShopixProduct(byId[CASEFLOW_IDS.skuSgBlanco])

    expect(mixer.category).toBe('Cocktail Mixers')
    expect(mixer.brand).toBe('LAVA')
    expect(mixer.image).toBe('/images/ecommerce-products/lava-spicy-jalapeno-margarita.webp')
    expect(mixer.price).toBe(56)
    expect(syrup.category).toBe('Cocktail Syrups')
    expect(spirit.category).toBe('Non-Alcoholic Spirits')
    expect(spirit.brand).toBe('Seven Giants')
    expect(spirit.image).toBe('/images/ecommerce-products/seven-giants-blanco.webp')
  })

  it('hides Inactive OG Colada from orderability and marks Scheduled as not orderable', () => {
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuOgColada]).isAvailable).toBe(false)
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuStrawberryWatermelon]).isAvailable).toBe(false)
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuStrawberryWatermelon]).isNew).toBe(true)
    expect(skuToShopixProduct(byId[CASEFLOW_IDS.skuOriginalGrape]).isAvailable).toBe(false)
  })
})
