import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { coupons } from '@/fake-db/coupons'
import { reviews } from '@/fake-db/reviews'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { MANUFACTURER_COMPANY_NAME } from '@/lib/caseflow-brand'
import { ghostSkus } from '@/lib/caseflow-ghost'

const leftoverOrderPages = [
  'src/app/(pages)/order/details/page.tsx',
  'src/app/(pages)/order/tracking/page.tsx'
]

describe('leftover template pages are Ghost Energy only', () => {
  const skuNames = ghostSkus(createCaseflowSeed()).map(sku => sku.productName)

  it('reviews only cover Ghost Energy catalog SKUs', () => {
    expect(reviews.length).toBeGreaterThan(0)
    expect(reviews.length).toBeLessThanOrEqual(skuNames.length * 2)

    for (const review of reviews) {
      expect(skuNames).toContain(review.product_name)
      expect(review.product_description).toMatch(/Ghost Energy/)
      expect(review.product_name).not.toMatch(/iPhone|Nike|Jordan|Echo Dot/i)
    }
  })

  it('coupons are Ghost Energy restaurant promos', () => {
    expect(coupons.length).toBeGreaterThan(0)
    expect(coupons.length).toBeLessThanOrEqual(6)

    for (const coupon of coupons) {
      expect(`${coupon.coupon_code} ${coupon.coupon_description}`).toMatch(/GHOST|ENERGY|TUSCAN|NEXTWAVE/i)
    }
  })

  it('legacy /order/details and /order/tracking redirect into Caseflow orders', () => {
    for (const file of leftoverOrderPages) {
      const source = readFileSync(file, 'utf8')

      expect(source).toMatch(/redirect\(/)
      expect(source).toMatch(/\/distributor\/orders/)
      expect(source).not.toMatch(/OrderDetailsView|OrderTrackingView/)
    }
  })

  it('keeps Ghost Energy as the only manufacturer brand in leftover reviews', () => {
    expect(MANUFACTURER_COMPANY_NAME).toBe('Ghost Energy')
  })
})
