// Next Imports
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

// Component Imports
import { ProductDetailView } from '@/shopix/views/pages/product'

// Data Imports
import { getProductById, getProductsByCategory } from '@/shopix/server/actions'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

type Params = {
  params: Promise<{ slug: string }>
}

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const { slug } = await params
  const product = await getProductById(slug)

  if (!product) {
    return generateSEOMetadata({ title: 'Product Not Found', url: `/store/product/${slug}` })
  }

  return generateSEOMetadata({
    title: product.name,
    description: product.description,
    url: `/store/product/${product.id}`
  })
}

const RELATED_PRODUCTS_LIMIT = 4

const ProductPage = async ({ params }: Params) => {
  const { slug } = await params
  const product = await getProductById(slug)

  if (!product) notFound()

  const sameCategory = await getProductsByCategory(product.category)
  const relatedProducts = sameCategory.filter(item => item.id !== product.id).slice(0, RELATED_PRODUCTS_LIMIT)

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />
}

export default ProductPage
