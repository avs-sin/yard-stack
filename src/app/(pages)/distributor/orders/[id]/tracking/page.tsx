import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import ContentCard from '@/components/layout/content-card'
import { findVendorOrder } from '@/lib/caseflow-lookup'
import OrderRecord from '@/views/pages/caseflow/order-record'

const DistributorOrderTrackingPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const { state } = await getCaseflowSnapshot()
  const order = findVendorOrder(state, id)

  if (!order) {
    return <ContentCard>Order not found</ContentCard>
  }

  const location = state.locations.find(item => item.id === order.deliveryLocationId)
  const tracking = state.tracking.filter(item => item.vendorOrderId === order.id)

  return (
    <ContentCard>
      <OrderRecord order={order} location={location} tracking={tracking} title='Tracking' canUpdateShipping />
    </ContentCard>
  )
}

export default DistributorOrderTrackingPage
