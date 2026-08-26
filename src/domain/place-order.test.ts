import { describe, expect, it } from 'vitest'

import { placeOrder } from '@/domain/place-order'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'

const seed = createCaseflowSeed()
const retailer = seed.companies.find(company => company.id === CASEFLOW_IDS.retailer)!

function baseInput(overrides: Partial<Parameters<typeof placeOrder>[0]> = {}) {
  return {
    orderId: 'order_new',
    orderNumber: '5435',
    retailer,
    deliveryLocationId: CASEFLOW_IDS.locationRetailer,
    paymentMethod: 'Sample card (fixture)',
    createdAt: '2026-08-25T12:00:00.000Z',
    lines: [{ skuId: CASEFLOW_IDS.skuTropicalMango, caseQuantity: 2 }],
    skus: seed.skus,
    checkout: seed.checkout,
    ...overrides
  }
}

describe('placeOrder', () => {
  it('creates a vendor order and one GHOST purchase order', () => {
    const result = placeOrder(baseInput())

    expect(result.ok).toBe(true)
    if (!result.ok) return

    expect(result.order.totalCents).toBe(10560)
    expect(result.order.shippingStatus).toBe('Pending')
    expect(result.order.paymentStatus).toBe('Pending')
    expect(result.purchaseOrders).toHaveLength(1)
    expect(result.purchaseOrders[0]?.poNumber).toBe('5435-GHOST')
    expect(result.purchaseOrders[0]?.manufacturerName).toBe('Ghost Energy')
    expect(result.purchaseOrders[0]?.lines).toHaveLength(1)
  })

  it('rejects unpublished and out-of-stock SKUs', () => {
    expect(placeOrder(baseInput({ lines: [{ skuId: CASEFLOW_IDS.skuStrawberryWatermelon, caseQuantity: 1 }] })).ok).toBe(
      false
    )
    expect(placeOrder(baseInput({ lines: [{ skuId: CASEFLOW_IDS.skuOriginalGrape, caseQuantity: 1 }] })).ok).toBe(false)
  })

  it('snapshots historical line data so later SKU edits do not rewrite the order', () => {
    const result = placeOrder(baseInput())

    expect(result.ok).toBe(true)
    if (!result.ok) return

    const mutated = seed.skus.map(item =>
      item.id === CASEFLOW_IDS.skuTropicalMango ? { ...item, casePriceCents: 9900, productName: 'Changed' } : item
    )

    const again = placeOrder(baseInput({ skus: mutated, orderId: 'order_later', orderNumber: '5436' }))

    expect(result.order.lines[0]?.casePriceCents).toBe(5280)
    expect(result.order.lines[0]?.productName).toBe('Tropical Mango')
    expect(again.ok && again.order.lines[0]?.casePriceCents).toBe(9900)
  })

  it('rejects non-positive quantities', () => {
    const result = placeOrder(baseInput({ lines: [{ skuId: CASEFLOW_IDS.skuTropicalMango, caseQuantity: 0 }] }))

    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.code).toBe('invalid_qty')
  })
})
