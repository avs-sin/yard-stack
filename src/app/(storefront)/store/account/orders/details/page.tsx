// Next Imports
import type { Metadata } from 'next'

// Component Imports
import { OrderDetailsView } from '@/shopix/views/account/order-details'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

// Data Imports
import { getOrderDetails } from '@/shopix/server/actions'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Order Details',
  description: 'View detailed information about your Shopix orders.',
  url: '/account/orders/details'
})

const OrderDetailsPage = async () => {
  const groups = await getOrderDetails()

  return <OrderDetailsView groups={groups} />
}

export default OrderDetailsPage
