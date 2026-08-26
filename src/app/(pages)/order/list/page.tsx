// Server Action Imports
import { getOrders } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import OrderListView from '@/views/pages/order/order-list'

const OrderListPage = async () => {
  const orders = await getOrders()

  return (
    <ContentCard>
      <OrderListView orders={orders} />
    </ContentCard>
  )
}

export default OrderListPage
