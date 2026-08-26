import { getOrders } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import OrderListView from '@/views/pages/order/order-list'

const DistributorOrdersPage = async () => {
  const orders = await getOrders()

  return (
    <ContentCard>
      <OrderListView orders={orders} />
    </ContentCard>
  )
}

export default DistributorOrdersPage
