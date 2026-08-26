import { describe, expect, it } from 'vitest'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { ghostPurchaseOrders, ghostSkus, ghostVendorOrders } from '@/lib/caseflow-ghost'
import {
  LAVA_BRAND_NAME,
  LAVA_COMPANY_NAME,
  MANUFACTURER_COMPANY_NAME,
  SEVEN_GIANTS_BRAND_NAME,
  SEVEN_GIANTS_COMPANY_NAME,
  VENDOR_COMPANY_NAME
} from '@/lib/caseflow-brand'

describe('createCaseflowSeed restaurant orders', () => {
  const seed = createCaseflowSeed()

  it('only includes Tuscan Cove restaurant orders in July and August 2026', () => {
    expect(seed.orders).toHaveLength(6)
    expect(seed.purchaseOrders).toHaveLength(6)

    for (const order of seed.orders) {
      expect(order.retailerId).toBe(CASEFLOW_IDS.retailer)
      expect(order.retailerName).toBe(VENDOR_COMPANY_NAME)

      const created = new Date(order.createdAt)
      const month = created.getUTCMonth()
      const year = created.getUTCFullYear()

      expect(year).toBe(2026)
      expect(month === 6 || month === 7).toBe(true)

      for (const line of order.lines) {
        expect(line.caseQuantity).toBeGreaterThan(0)
        expect(line.caseQuantity).toBeLessThanOrEqual(2)
      }
    }
  })

  it('keeps Ghost Energy as the only manufacturer on restaurant orders and admin catalog helpers', () => {
    const manufacturers = seed.companies.filter(company => company.kind === 'manufacturer')

    expect(manufacturers.map(company => company.name)).toEqual([
      MANUFACTURER_COMPANY_NAME,
      LAVA_COMPANY_NAME,
      SEVEN_GIANTS_COMPANY_NAME
    ])
    expect(ghostSkus(seed)).toHaveLength(6)
    expect(ghostSkus(seed).every(sku => sku.brand === MANUFACTURER_COMPANY_NAME)).toBe(true)
    expect(ghostSkus(seed).every(sku => sku.category === 'Energy Drinks')).toBe(true)
    expect(ghostVendorOrders(seed)).toHaveLength(6)
    expect(ghostPurchaseOrders(seed)).toHaveLength(6)
    expect(ghostPurchaseOrders(seed).every(purchaseOrder => purchaseOrder.manufacturerName === MANUFACTURER_COMPANY_NAME)).toBe(
      true
    )
    expect(seed.skus.every(sku => typeof sku.description === 'string' && sku.description.length > 0)).toBe(true)
    expect(seed.skus.every(sku => sku.image?.endsWith('.webp'))).toBe(true)
  })

  it('adds LAVA mixers/syrups and Seven Giants NA tequila after Ghost', () => {
    const lava = seed.skus.filter(sku => sku.brand === LAVA_BRAND_NAME)
    const spirits = seed.skus.filter(sku => sku.brand === SEVEN_GIANTS_BRAND_NAME)

    expect(lava).toHaveLength(12)
    expect(lava.filter(sku => sku.category === 'Cocktail Mixers')).toHaveLength(8)
    expect(lava.filter(sku => sku.category === 'Cocktail Syrups')).toHaveLength(4)
    expect(lava.every(sku => sku.packConfiguration === '6-pack')).toBe(true)
    expect(spirits).toHaveLength(3)
    expect(spirits.every(sku => sku.category === 'Non-Alcoholic Spirits')).toBe(true)
    expect(spirits.map(sku => sku.sku)).toEqual([
      'think-sevengiants-blancostylepk1',
      'think-sevengiants-reposadostylepk1',
      'think-sevengiants-anejostylepk1'
    ])
  })

  it('creates one manufacturer PO per restaurant order', () => {
    const orderIds = seed.orders.map(order => order.id).sort()
    const poOrderIds = seed.purchaseOrders.map(purchaseOrder => purchaseOrder.vendorOrderId).sort()

    expect(poOrderIds).toEqual(orderIds)
    expect(seed.purchaseOrders.every(purchaseOrder => purchaseOrder.manufacturerId === CASEFLOW_IDS.manufacturerGhost)).toBe(
      true
    )
  })
})
