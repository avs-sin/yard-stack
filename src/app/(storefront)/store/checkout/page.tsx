// Next Imports
import type { Metadata } from 'next'

// Component Imports
import ContentCard from '@/shopix/components/layout/content-card'
import { CheckoutView } from '@/shopix/views/pages/checkout'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Checkout quote',
  description: 'Request a Next Wave Beverage wholesale case quote. This storefront does not charge a card.',
  url: '/store/checkout'
})

const CheckoutPage = () => {
  return (
    <ContentCard>
      <CheckoutView />
    </ContentCard>
  )
}

export default CheckoutPage
