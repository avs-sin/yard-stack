import { getPopularProducts } from '@/lib/caseflow-dashboard-data'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'

const seed = createCaseflowSeed()

export const popularProducts = getPopularProducts(seed)

export const productTableData = seed.skus.map((sku, index) => ({
  id: String(index + 1),
  productImage: `/images/ecommerce-products/${sku.image}`,
  product: sku.productName,
  brand: sku.brand,
  category: sku.category
}))
