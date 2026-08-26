import { describe, expect, it } from 'vitest'

import { isOrderable, isVisibleInStorefront, isVisibleInVendorCatalog, matchesSkuFilters } from '@/domain/sku'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'

const skus = createCaseflowSeed().skus

function skuById(id: string) {
  const found = skus.find(item => item.id === id)

  if (!found) throw new Error(id)

  return found
}

describe('sku visibility', () => {
  it('shows only published SKUs in the vendor catalog', () => {
    expect(isVisibleInVendorCatalog(skuById(CASEFLOW_IDS.skuWelchGrape))).toBe(true)
    expect(isVisibleInVendorCatalog(skuById(CASEFLOW_IDS.skuOriginalGrape))).toBe(true)
    expect(isVisibleInVendorCatalog(skuById(CASEFLOW_IDS.skuStrawberryWatermelon))).toBe(false)
    expect(isVisibleInVendorCatalog(skuById(CASEFLOW_IDS.skuOgColada))).toBe(false)
  })

  it('shows published and scheduled SKUs on the distributor storefront', () => {
    expect(isVisibleInStorefront(skuById(CASEFLOW_IDS.skuWelchGrape))).toBe(true)
    expect(isVisibleInStorefront(skuById(CASEFLOW_IDS.skuStrawberryWatermelon))).toBe(true)
    expect(isVisibleInStorefront(skuById(CASEFLOW_IDS.skuOgColada))).toBe(false)
  })

  it('allows ordering only published in-stock SKUs', () => {
    expect(isOrderable(skuById(CASEFLOW_IDS.skuTropicalMango))).toBe(true)
    expect(isOrderable(skuById(CASEFLOW_IDS.skuOriginalGrape))).toBe(false)
    expect(isOrderable(skuById(CASEFLOW_IDS.skuStrawberryWatermelon))).toBe(false)
  })

  it('filters by search and stock', () => {
    expect(matchesSkuFilters(skuById(CASEFLOW_IDS.skuOrangeCream), { search: 'oc8.4' })).toBe(true)
    expect(matchesSkuFilters(skuById(CASEFLOW_IDS.skuOrangeCream), { stockStatus: 'Out of Stock' })).toBe(false)
  })
})
