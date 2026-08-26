import { getOrders } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { requireRole } from '@/lib/caseflow-guard'
import OrderListView from '@/views/pages/order/order-list'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorOrdersPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const orders = await getOrders()

  return (
    <VendorTabLayout>
      <ContentCard>
        <OrderListView orders={orders} />
      </ContentCard>
    </VendorTabLayout>
  )
}

export default VendorOrdersPage
