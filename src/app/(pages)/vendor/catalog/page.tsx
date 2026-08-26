import { getProducts } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { requireRole } from '@/lib/caseflow-guard'
import ProductListView from '@/views/pages/products/list'

const VendorCatalogPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const products = await getProducts()

  return (
    <ContentCard>
      <ProductListView products={products} mode='catalog' />
    </ContentCard>
  )
}

export default VendorCatalogPage
