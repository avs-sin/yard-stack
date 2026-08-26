import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import ContentCard from '@/components/layout/content-card'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { purchaseOrderAsVendorOrder } from '@/fake-db/caseflow/po-as-order'
import { findPurchaseOrder } from '@/lib/caseflow-lookup'
import OrderRecord from '@/views/pages/caseflow/order-record'

const ManufacturerPurchaseOrderPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const { session, state } = await getCaseflowSnapshot()
  const po = findPurchaseOrder(state, decodeURIComponent(id))

  if (!po || po.manufacturerId !== session.actorId) {
    return <ContentCard>Purchase order not found</ContentCard>
  }

  const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)
  const location = state.locations.find(item => item.id === po.deliveryLocationId)
  const tracking = state.tracking.filter(item => item.purchaseOrderId === po.id || item.vendorOrderId === po.vendorOrderId)
  const order = purchaseOrderAsVendorOrder(po, retailer)

  return (
    <ContentCard>
      <OrderRecord
        order={order}
        location={location}
        tracking={tracking}
        hidePayment
        title='Purchase order'
        canUpdateShipping
      />
    </ContentCard>
  )
}

export default ManufacturerPurchaseOrderPage
