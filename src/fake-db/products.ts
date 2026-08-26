import { skuToProduct } from '@/fake-db/caseflow/adapters'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import type { Product } from '@/types/product'

export const products: Product[] = createCaseflowSeed().skus.map((sku, index) => skuToProduct(sku, index))
