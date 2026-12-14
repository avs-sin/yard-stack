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

const leftoverOrderListPage = 'src/app/(pages)/order/list/page.tsx'

const leftoverProductPages = [
  'src/app/(pages)/products/add/page.tsx',
  'src/app/(pages)/products/categories-list/page.tsx',
  'src/app/(pages)/products/list/page.tsx',
  'src/app/(pages)/products/discount-coupons/page.tsx'
]

const leftoverManufacturerPages = [
  'src/app/(pages)/vendor/list/page.tsx',
  'src/app/(pages)/vendor/details/page.tsx',
  'src/app/(pages)/vendor/create/page.tsx'
]

const leftoverTrackingPages = [
  'src/app/(pages)/distributor/orders/[id]/tracking/page.tsx',
  'src/app/(pages)/manufacturer/purchase-orders/[id]/tracking/page.tsx'
]

const leftoverVendorPages = [
  'src/app/(pages)/customer/all/page.tsx',
  'src/app/(pages)/customer/overview/page.tsx',
  'src/app/(pages)/customer/security/page.tsx',
  'src/app/(pages)/customer/billing/page.tsx',
  'src/app/(pages)/customer/notifications/page.tsx'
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

  it('legacy /customer pages redirect distributors into vendor list and account routes', () => {
    for (const file of leftoverVendorPages) {
      const source = readFileSync(file, 'utf8')

      expect(source).toMatch(/redirect\(/)
      expect(source).toMatch(/DISTRIBUTOR_VENDORS_HREF|vendorAccountHref/)
      expect(source).toMatch(/getCaseflowSession/)
      expect(source).toMatch(/redirect\('\/manufacturer'\)/)
      expect(source).toMatch(/redirect\('\/vendor'\)|redirect\('\/vendor\/account'\)/)
      expect(source).not.toMatch(
        /CustomerAllView|CustomerOverviewView|CustomerSecurityView|CustomerBillingView|CustomerNotificationsView/
      )

      if (file.endsWith('/customer/all/page.tsx')) {
        expect(source).toMatch(/redirect\('\/vendor'\)/)
      } else {
        expect(source).toMatch(/redirect\('\/vendor\/account'\)/)
      }
    }
  })

  it('legacy product add, list, and category list redirect into tabbed product pages', () => {
    for (const file of leftoverProductPages) {
      const source = readFileSync(file, 'utf8')

      expect(source).toMatch(/redirect\(/)
      expect(source).toMatch(/\/distributor\/products/)
      expect(source).toMatch(/\/manufacturer\/products/)
      expect(source).toMatch(/getCaseflowSession/)
      expect(source).toMatch(/\/vendor\/catalog/)
      expect(source).not.toMatch(/ProductListView|ProductAddView|ProductCategoryListView|DiscountCouponsView/)
    }
  })

  it('legacy /vendor/list and /vendor/details redirect distributors into manufacturers', () => {
    for (const file of leftoverManufacturerPages) {
      const source = readFileSync(file, 'utf8')

      expect(source).toMatch(/redirect\(/)
      expect(source).toMatch(/DISTRIBUTOR_MANUFACTURERS_HREF|manufacturerRecordHref/)
      expect(source).toMatch(/getCaseflowSession/)
      expect(source).toMatch(/redirect\('\/manufacturer'\)/)
      expect(source).toMatch(/redirect\('\/vendor'\)|redirect\('\/vendor\/account'\)/)
      expect(source).not.toMatch(/VendorListView|VendorDetailsView|VendorCreateView/)

      if (file.endsWith('/vendor/details/page.tsx')) {
        expect(source).toMatch(/redirect\('\/vendor\/account'\)/)
      } else {
        expect(source).toMatch(/redirect\('\/vendor'\)/)
      }
    }
  })

  it('legacy tracking URLs redirect onto the order or purchase order', () => {
    for (const file of leftoverTrackingPages) {
      const source = readFileSync(file, 'utf8')

      expect(source).toMatch(/redirect\(/)
      expect(source).not.toMatch(/OrderRecord|OrderTrackingView/)
    }
  })

  it('legacy /order/details and /order/tracking redirect into Caseflow orders', () => {
    for (const file of leftoverOrderPages) {
      const source = readFileSync(file, 'utf8')

      expect(source).toMatch(/redirect\(/)
      expect(source).toMatch(/\/distributor\/orders/)
      expect(source).toMatch(/getCaseflowSession/)
      expect(source).toMatch(/\/manufacturer\/purchase-orders\/5434-GHOST/)
      expect(source).toMatch(/\/vendor\/orders\/5434/)
      expect(source).not.toMatch(/OrderDetailsView|OrderTrackingView/)
    }
  })

  it('legacy /order/list redirects each role into Caseflow orders', () => {
    const source = readFileSync(leftoverOrderListPage, 'utf8')

    expect(source).toMatch(/redirect\(/)
    expect(source).toMatch(/\/distributor\/orders/)
    expect(source).toMatch(/\/manufacturer\/purchase-orders|\/vendor\/orders/)
    expect(source).not.toMatch(/OrderListView/)
  })

  it('keeps Ghost Energy as the only manufacturer brand in leftover reviews', () => {
    expect(MANUFACTURER_COMPANY_NAME).toBe('Ghost Energy')
  })
})
