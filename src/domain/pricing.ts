import { isPositiveWholeNumber } from '@/domain/money'
import type { CheckoutConfig, OrderLineSnapshot, Sku } from '@/types/caseflow'

export type PricingLineInput = {
  sku: Sku
  caseQuantity: number
}

export type OrderTotals = {
  lines: OrderLineSnapshot[]
  subtotalCents: number
  shippingCents: number
  taxCents: number
  totalCents: number
}

export function snapshotLine(sku: Sku, caseQuantity: number): OrderLineSnapshot {
  const casePriceCents = sku.discountedCasePriceCents ?? sku.casePriceCents

  return {
    skuId: sku.id,
    sku: sku.sku,
    productName: sku.productName,
    packConfiguration: sku.packConfiguration,
    unitSize: sku.unitSize,
    casePriceCents,
    caseQuantity,
    lineTotalCents: casePriceCents * caseQuantity,
    manufacturerId: sku.manufacturerId,
    manufacturerName: sku.manufacturerName
  }
}

export function calculateOrderTotals(lines: PricingLineInput[], checkout: CheckoutConfig): OrderTotals {
  const snapshots = lines.map(({ sku, caseQuantity }) => {
    if (!isPositiveWholeNumber(caseQuantity)) {
      throw new Error('Case quantity must be a positive whole number')
    }

    return snapshotLine(sku, caseQuantity)
  })

  const subtotalCents = snapshots.reduce((sum, line) => sum + line.lineTotalCents, 0)

  const taxableCents = lines.reduce((sum, { sku, caseQuantity }) => {
    if (!sku.chargeTax) return sum

    return sum + snapshotLine(sku, caseQuantity).lineTotalCents
  }, 0)

  const taxCents = Math.round((taxableCents * checkout.taxRateBps) / 10_000)
  const shippingCents = checkout.shippingCents

  return {
    lines: snapshots,
    subtotalCents,
    shippingCents,
    taxCents,
    totalCents: subtotalCents + shippingCents + taxCents
  }
}
