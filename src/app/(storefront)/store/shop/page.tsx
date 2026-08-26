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
  description:
    'Browse Ghost Energy, LAVA mixers and syrups, and Seven Giants non-alcoholic spirits from Next Wave Beverage.',
  url: '/shop'
})

const ShopPage = async () => {
  const products = await getProducts()

  return <ShopView products={products} />
}

export default ShopPage
