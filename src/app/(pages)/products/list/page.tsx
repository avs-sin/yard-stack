import { redirect } from 'next/navigation'

import { getProducts } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { getCaseflowSession } from '@/lib/caseflow-session'
import ProductListView from '@/views/pages/products/list'

const ProductListPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products')
  if (session.role === 'manufacturer') redirect('/manufacturer/products')

  const products = await getProducts()

  return (
    <ContentCard>
      <ProductListView products={products} />
    </ContentCard>
  )
}

export default ProductListPage
