// Type Imports
import type { Category } from '@/types/category'

import AddCategorySheet from './add-category-sheet'
import CategoryTable from './table/category-table'

// Props
type Props = {
  categories: Category[]
}

const ProductCategoryListView = ({ categories }: Props) => {
  return (
    <div className='space-y-6'>
      <CategoryTable data={categories} />
      <AddCategorySheet />
    </div>
  )
}

export default ProductCategoryListView
