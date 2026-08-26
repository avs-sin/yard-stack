import { describe, expect, it } from 'vitest'

import { calculateOrderTotals, snapshotLine } from '@/domain/pricing'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'

describe('pricing', () => {
  it('uses current case price and does not treat the client total as source', () => {
    const sku = createCaseflowSeed().skus.find(item => item.id === CASEFLOW_IDS.skuTropicalMango)!
    const line = snapshotLine(sku, 2)

    expect(line.casePriceCents).toBe(5280)
    expect(line.lineTotalCents).toBe(10560)
    expect(line.packConfiguration).toBe('24-pack')
  })

  it('applies configured shipping and tax from the server config', () => {
    const sku = createCaseflowSeed().skus.find(item => item.id === CASEFLOW_IDS.skuWelchGrape)!
    const taxable = { ...sku, chargeTax: true }
    const totals = calculateOrderTotals([{ sku: taxable, caseQuantity: 1 }], { shippingCents: 800, taxRateBps: 1000 })

    expect(totals.subtotalCents).toBe(2640)
    expect(totals.shippingCents).toBe(800)
    expect(totals.taxCents).toBe(264)
    expect(totals.totalCents).toBe(3704)
  })
})
