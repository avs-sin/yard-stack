import { formatCents } from '@/domain/money'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { skuImageFilename } from '@/fake-db/caseflow/sku-images'
import { ghostSkus, ghostVendorOrders } from '@/lib/caseflow-ghost'
import { MANUFACTURER_COMPANY_NAME } from '@/lib/caseflow-brand'
import type { Category } from '@/types/category'

export function getCaseflowCategories(): Category[] {
  const state = createCaseflowSeed()
  const skus = ghostSkus(state)
  const hero = skus.find(sku => sku.id === CASEFLOW_IDS.skuTropicalMango) ?? skus[0]
  const spent = ghostVendorOrders(state).reduce((sum, order) => sum + order.totalCents, 0)

  return [
    {
      id: 1,
      cat_image: hero ? skuImageFilename(hero.id, hero.image) : 'placeholder.svg',
      categories: 'Energy Drinks',
      category_detail: `${MANUFACTURER_COMPANY_NAME} ready-to-drink flavors sold by the case.`,
      total_earnings: formatCents(spent),
      total_products: skus.length
    }
  ]
}

export const categories: Category[] = getCaseflowCategories()
