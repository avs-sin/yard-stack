import { describe, expect, it } from 'vitest'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'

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

  it('creates one manufacturer PO per restaurant order', () => {
    const orderIds = seed.orders.map(order => order.id).sort()
    const poOrderIds = seed.purchaseOrders.map(purchaseOrder => purchaseOrder.vendorOrderId).sort()

    expect(poOrderIds).toEqual(orderIds)
    expect(seed.purchaseOrders.every(purchaseOrder => purchaseOrder.manufacturerId === CASEFLOW_IDS.manufacturerGhost)).toBe(
      true
    )
  })
})
