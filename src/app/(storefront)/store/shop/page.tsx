// Next Imports
import type { Metadata } from 'next'

// Component Imports
import { ShopView } from '@/shopix/views/pages/shop'

// Data Imports
import { getProducts } from '@/shopix/server/actions'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Shop',
  description: 'Browse Ghost Energy cases from Next Wave Beverage. Filter by flavor, pack, and price.',
  url: '/shop'
})

const ShopPage = async () => {
  const products = await getProducts()

  return <ShopView products={products} />
}

export default ShopPage
