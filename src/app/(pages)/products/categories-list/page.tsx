// Server Action Imports
import { getCategories } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import ProductCategoryListView from '@/views/pages/products/category-list'

const ProductCategoryListPage = async () => {
  const categories = await getCategories()

  return (
    <ContentCard>
      <ProductCategoryListView categories={categories} />{' '}
    </ContentCard>
  )
}

export default ProductCategoryListPage
