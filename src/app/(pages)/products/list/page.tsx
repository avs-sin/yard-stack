// Server Action Imports
import { getProducts } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import ProductListView from '@/views/pages/products/list'

const ProductListPage = async () => {
  const products = await getProducts()

  return (
    <ContentCard>
      <ProductListView products={products} />
    </ContentCard>
  )
}

export default ProductListPage
