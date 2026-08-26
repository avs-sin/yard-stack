import { getProducts } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import ProductListView from '@/views/pages/products/list'

const ManufacturerProductsPage = async () => {
  const products = await getProducts()

  return (
    <ContentCard>
      <ProductListView products={products} mode='supplier' />
    </ContentCard>
  )
}

export default ManufacturerProductsPage
