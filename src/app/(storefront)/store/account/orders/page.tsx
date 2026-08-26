import type { Metadata } from 'next'

import OrdersView from '@/shopix/views/account/orders'
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'
import { getStorefrontOrders } from '@/app/server/storefront-actions'

export const metadata: Metadata = generateSEOMetadata({
  title: 'My Orders',
  description: 'Track Tuscan Cove restocks from Next Wave Beverage.',
  url: '/store/account/orders'
})

const OrdersPage = async () => {
  const orders = await getStorefrontOrders()

  return <OrdersView orders={orders} />
}

export default OrdersPage
