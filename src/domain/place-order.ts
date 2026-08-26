import { isPositiveWholeNumber } from '@/domain/money'
import { calculateOrderTotals } from '@/domain/pricing'
import { isOrderable } from '@/domain/sku'
import type { CheckoutConfig, Company, PurchaseOrder, Sku, VendorOrder } from '@/types/caseflow'

export type PlaceOrderLineInput = {
  skuId: string
  caseQuantity: number
}

export type PlaceOrderInput = {
  orderId: string
  orderNumber: string
  retailer: Company
  deliveryLocationId: string
  paymentMethod: string
  createdAt: string
  lines: PlaceOrderLineInput[]
  skus: Sku[]
  checkout: CheckoutConfig
}

export type PlaceOrderFailure = {
  ok: false
  code: 'empty_cart' | 'sku_missing' | 'not_published' | 'out_of_stock' | 'invalid_qty'
  message: string
}

export type PlaceOrderSuccess = {
  ok: true
  order: VendorOrder
  purchaseOrders: PurchaseOrder[]
}

export type PlaceOrderResult = PlaceOrderSuccess | PlaceOrderFailure

export function manufacturerPoSuffix(manufacturerName: string, manufacturerId: string): string {
  const fromName = manufacturerName.replace(/[^A-Za-z0-9]+/g, '').toUpperCase()

  if (fromName.startsWith('GHOST')) return 'GHOST'

  return fromName.slice(0, 12) || manufacturerId.replace(/[^A-Za-z0-9]+/g, '').toUpperCase()
}

export function placeOrder(input: PlaceOrderInput): PlaceOrderResult {
  if (input.lines.length === 0) {
    return { ok: false, code: 'empty_cart', message: 'Cart is empty' }
  }

  const resolved: { sku: Sku; caseQuantity: number }[] = []

  for (const line of input.lines) {
    const sku = input.skus.find(item => item.id === line.skuId)

    if (!sku) {
      return { ok: false, code: 'sku_missing', message: `SKU ${line.skuId} was not found` }
    }

    if (sku.publicationStatus !== 'Published') {
      return { ok: false, code: 'not_published', message: `${sku.sku} is not published` }
    }

    if (!isOrderable(sku) || sku.stockStatus !== 'In Stock') {
      return { ok: false, code: 'out_of_stock', message: `${sku.sku} is not in stock` }
    }

    if (!isPositiveWholeNumber(line.caseQuantity)) {
      return { ok: false, code: 'invalid_qty', message: 'Case quantity must be a positive whole number' }
    }

    resolved.push({ sku, caseQuantity: line.caseQuantity })
  }

  const totals = calculateOrderTotals(resolved, input.checkout)

  const groups = new Map<string, typeof totals.lines>()

  for (const line of totals.lines) {
    const current = groups.get(line.manufacturerId) ?? []

    current.push(line)
    groups.set(line.manufacturerId, current)
  }

  const purchaseOrders: PurchaseOrder[] = []

  for (const [manufacturerId, lines] of groups) {
    const manufacturerName = lines[0]?.manufacturerName ?? manufacturerId
    const suffix = manufacturerPoSuffix(manufacturerName, manufacturerId)
    const manufacturerTotalCents = lines.reduce((sum, line) => sum + line.lineTotalCents, 0)

    purchaseOrders.push({
      id: `po_${input.orderId}_${manufacturerId}`,
      poNumber: `${input.orderNumber}-${suffix}`,
      vendorOrderId: input.orderId,
      vendorOrderNumber: input.orderNumber,
      manufacturerId,
      manufacturerName,
      deliveryLocationId: input.deliveryLocationId,
      createdAt: input.createdAt,
      shippingStatus: 'Pending',
      manufacturerTotalCents,
      lines
    })
  }

  const order: VendorOrder = {
    id: input.orderId,
    orderNumber: input.orderNumber,
    retailerId: input.retailer.id,
    retailerName: input.retailer.name,
    retailerEmail: input.retailer.email,
    deliveryLocationId: input.deliveryLocationId,
    createdAt: input.createdAt,
    paymentStatus: 'Pending',
    shippingStatus: 'Pending',
    paymentMethod: input.paymentMethod,
    subtotalCents: totals.subtotalCents,
    shippingCents: totals.shippingCents,
    taxCents: totals.taxCents,
    totalCents: totals.totalCents,
    lines: totals.lines,
    purchaseOrderIds: purchaseOrders.map(po => po.id)
  }

  return { ok: true, order, purchaseOrders }
}
