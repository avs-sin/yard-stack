import { getProducts } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import DistributorProductTabLayout from '@/views/pages/products/distributor-product-tab-layout'
import ProductListView from '@/views/pages/products/list'

const DistributorProductsPage = async () => {
  const products = await getProducts()

  return (
    <DistributorProductTabLayout>
      <ContentCard>
        <p className='text-muted-foreground mb-4 text-sm'>
          Data-quality note: Welch’s Grape pack configuration is supplied as “Single” while the catalog is sold by the
          case. Case-pack count is not provided.
        </p>
        <ProductListView products={products} mode='full' />
      </ContentCard>
    </DistributorProductTabLayout>
  )
}

export default DistributorProductsPage
