import { getCategories } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import ManufacturerProductTabLayout from '@/views/pages/products/manufacturer-product-tab-layout'
import ProductCategoryListView from '@/views/pages/products/category-list'

const ManufacturerProductCategoriesPage = async () => {
  const categories = await getCategories()

  return (
    <ManufacturerProductTabLayout>
      <ContentCard>
        <ProductCategoryListView categories={categories} />
      </ContentCard>
    </ManufacturerProductTabLayout>
  )
}

export default ManufacturerProductCategoriesPage
