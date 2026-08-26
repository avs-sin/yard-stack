import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { skuImageFilename } from '@/fake-db/caseflow/sku-images'
import { MANUFACTURER_COMPANY_NAME, VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'
import { ghostSkus } from '@/lib/caseflow-ghost'
import type { Review } from '@/types/review'

const seed = createCaseflowSeed()
const catalog = ghostSkus(seed)

const reviewers = [
  { name: 'Sam K.', email: 'sk@tuscancove.local', avatar: null },
  { name: 'Bar lead', email: 'bar@tuscancove.local', avatar: null }
]

const dates = ['8 Jul 2026', '16 Jul 2026', '28 Jul 2026', '7 Aug 2026', '14 Aug 2026', '20 Aug 2026']

export const reviews: Review[] = catalog.map((sku, index) => {
  const reviewer = reviewers[index % reviewers.length]

  return {
    id: index + 1,
    product_name: sku.productName,
    product_description: `${MANUFACTURER_COMPANY_NAME} ${sku.packConfiguration} restocked by ${VENDOR_COMPANY_NAME}`,
    product_image: skuImageFilename(sku.id, sku.image),
    reviewer_name: reviewer.name,
    reviewer_email: reviewer.email,
    reviewer_avatar: reviewer.avatar,
    rating: index % 2 === 0 ? 5 : 4,
    date: dates[index] ?? '20 Aug 2026',
    status: index === catalog.length - 1 ? 'Pending' : 'Published'
  }
})
