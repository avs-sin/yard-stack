'use client'

// React Imports
import { useEffect } from 'react'

// Next Imports
import Link from 'next/link'

// Type Imports
import type { Product } from '@/shopix/types/product'

// Component Imports
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/shopix/components/ui/breadcrumb'
import ContentLayout from '@/shopix/components/layout/content-layout'
import ProductCarousel from '@/shopix/views/pages/product/product-carousel'
import ProductInfo from '@/shopix/views/pages/product/product-info'
import ProductHighlights from '@/shopix/views/pages/product/product-highlights'
import ProductReviews from '@/shopix/views/pages/product/product-reviews'
import RelatedProducts from '@/shopix/views/pages/product/related-products'
import CategoryBenefits from '@/shopix/views/pages/category/category-benefits'

// Store Imports
import { useProductsStore } from '@/shopix/store/products-store'

type Props = {
  product: Product
  relatedProducts: Product[]
}

const ProductDetailView = ({ product, relatedProducts }: Props) => {
  const initializeProducts = useProductsStore(state => state.initializeProducts)

  useEffect(() => {
    const state = useProductsStore.getState()
    const existingProduct = state.products.get(product.id)

    if (!existingProduct) {
      initializeProducts([product])
    }
  }, [product.id, product, initializeProducts])

  return (
    <main className='flex-1'>
      <section className='py-8 lg:py-14'>
        <ContentLayout>
          <Breadcrumb className='mb-1.5'>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href='/store' />}>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href='/store/shop' />}>Shop</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className='text-primary'>{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className='grid gap-6 lg:grid-cols-2 lg:gap-8'>
            <ProductCarousel images={product.images} alt={product.name} />
            <ProductInfo product={product} />
          </div>
        </ContentLayout>
      </section>

      <ProductHighlights rows={product.highlights} />
      <ProductReviews
        productId={product.id}
        reviews={product.reviews}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />
      <RelatedProducts products={relatedProducts} />
      <CategoryBenefits />
    </main>
  )
}

export { ProductDetailView }
export default ProductDetailView
