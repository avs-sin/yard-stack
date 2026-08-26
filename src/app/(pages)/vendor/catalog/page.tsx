import { getProducts } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { requireRole } from '@/lib/caseflow-guard'
import ProductListView from '@/views/pages/products/list'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorCatalogPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const products = await getProducts()

  return (
    <VendorTabLayout>
      <ContentCard>
        <p className='text-muted-foreground mb-4 text-sm'>
          Tuscan Cove can order published Ghost Energy SKUs from Next Wave Beverage. Unpublished flavors stay hidden.
        </p>
        <ProductListView products={products} mode='catalog' />
      </ContentCard>
    </VendorTabLayout>
  )
}

export default VendorCatalogPage
