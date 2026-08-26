import { describe, expect, it } from 'vitest'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import {
  purchaseOrderToOrder,
  skuToProduct,
  vendorOrderToOrder,
  vendorOrderToStorefrontOrder
} from '@/fake-db/caseflow/adapters'

describe('caseflow portal adapters keep string Caseflow ids', () => {
  const seed = createCaseflowSeed()
  const sku = seed.skus.find(item => item.id === CASEFLOW_IDS.skuWelchGrape)
  const order = seed.orders.find(item => item.id === CASEFLOW_IDS.order)
  const po = seed.purchaseOrders.find(item => item.id === CASEFLOW_IDS.purchaseOrder)

  it('maps Sku.id through Product.id instead of a list index', () => {
    expect(sku).toBeDefined()
    const product = skuToProduct(sku!)

    expect(product.id).toBe(CASEFLOW_IDS.skuWelchGrape)
    expect(product.id).not.toBe(1)
  })

  it('maps VendorOrder.id through portal Order.id', () => {
    expect(order).toBeDefined()
    const portal = vendorOrderToOrder(order!)

    expect(portal.id).toBe(CASEFLOW_IDS.order)
    expect(portal.order).toBe(CASEFLOW_IDS.orderNumber)
  })

  it('maps PurchaseOrder.id through portal Order.id', () => {
    expect(po).toBeDefined()
    const portal = purchaseOrderToOrder(po!, 'Tuscan Cove', 'orders@tuscancove.local')

    expect(portal.id).toBe(CASEFLOW_IDS.purchaseOrder)
    expect(portal.order).toBe(CASEFLOW_IDS.purchaseOrderNumber)
  })

  it('maps a vendor order onto store account orders with the Caseflow id', () => {
    expect(order).toBeDefined()
    const storeOrder = vendorOrderToStorefrontOrder(order!)

    expect(storeOrder.id).toBe(CASEFLOW_IDS.order)
    expect(storeOrder.orderId).toBe(CASEFLOW_IDS.order)
    expect(storeOrder.orderId).not.toMatch(/^NW-/)
  })
})
