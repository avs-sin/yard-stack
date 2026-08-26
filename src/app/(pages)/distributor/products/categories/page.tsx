import { getCategories } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import DistributorProductTabLayout from '@/views/pages/products/distributor-product-tab-layout'
import ProductCategoryListView from '@/views/pages/products/category-list'

const DistributorProductCategoriesPage = async () => {
  const categories = await getCategories()

  return (
    <DistributorProductTabLayout>
      <ContentCard>
        <ProductCategoryListView categories={categories} />
      </ContentCard>
    </DistributorProductTabLayout>
  )
}

export default DistributorProductCategoriesPage
