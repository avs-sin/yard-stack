// Type Imports
import type { Product } from '@/types/product'

import ProductStatsCards from './stats-cards'
import ProductListTable from './table/product-list-table'
import type { ProductTableMode } from './table/product-list-table'

// Props
type Props = {
  products: Product[]
  mode?: ProductTableMode
}

const ProductListView = ({ products, mode = 'full' }: Props) => {
  return (
    <div className='space-y-6'>
      <ProductStatsCards />
      <ProductListTable data={products} mode={mode} />
    </div>
  )
}

export default ProductListView
