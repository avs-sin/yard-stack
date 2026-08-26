import { redirect } from 'next/navigation'

import { getCategories } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { getCaseflowSession } from '@/lib/caseflow-session'
import ProductCategoryListView from '@/views/pages/products/category-list'

const ProductCategoryListPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products/categories')
  if (session.role === 'manufacturer') redirect('/manufacturer/products/categories')

  const categories = await getCategories()

  return (
    <ContentCard>
      <ProductCategoryListView categories={categories} />
    </ContentCard>
  )
}

export default ProductCategoryListPage
