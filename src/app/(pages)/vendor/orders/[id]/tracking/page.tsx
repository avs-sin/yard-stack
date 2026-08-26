import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import ContentCard from '@/components/layout/content-card'
import { findVendorOrder } from '@/lib/caseflow-lookup'
import { requireRole } from '@/lib/caseflow-guard'
import OrderRecord from '@/views/pages/caseflow/order-record'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorOrderTrackingPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const { id } = await params
  const { session, state } = await getCaseflowSnapshot()
  const order = findVendorOrder(state, id)

  if (!order || order.retailerId !== session.actorId) {
    return <ContentCard>Order not found</ContentCard>
  }

  const location = state.locations.find(item => item.id === order.deliveryLocationId)
  const tracking = state.tracking.filter(item => item.vendorOrderId === order.id)

  return (
    <VendorTabLayout>
      <ContentCard>
        <OrderRecord order={order} location={location} tracking={tracking} title='Tracking' />
      </ContentCard>
    </VendorTabLayout>
  )
}

export default VendorOrderTrackingPage
