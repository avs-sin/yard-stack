import { getProducts } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import ManufacturerProductTabLayout from '@/views/pages/products/manufacturer-product-tab-layout'
import ProductListView from '@/views/pages/products/list'

const ManufacturerProductsPage = async () => {
  const products = await getProducts()

  return (
    <ManufacturerProductTabLayout>
      <ContentCard>
        <p className='text-muted-foreground mb-4 text-sm'>
          Ghost Energy SKUs only. Matching purchase orders stay on the purchase-order list.
        </p>
        <ProductListView products={products} mode='supplier' />
      </ContentCard>
    </ManufacturerProductTabLayout>
  )
}

export default ManufacturerProductsPage
