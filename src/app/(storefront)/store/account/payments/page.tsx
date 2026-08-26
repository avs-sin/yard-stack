// Next Imports
import type { Metadata } from 'next'

// Component Imports
import { PaymentsView } from '@/shopix/views/account/payments'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Payments',
  description: 'Manage your saved payment methods on your Shopix account.',
  url: '/account/payments'
})

const PaymentsPage = () => {
  return <PaymentsView />
}

export default PaymentsPage
