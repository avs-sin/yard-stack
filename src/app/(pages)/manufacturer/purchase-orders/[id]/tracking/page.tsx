import { redirect } from 'next/navigation'

const ManufacturerPurchaseOrderTrackingPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  redirect(`/manufacturer/purchase-orders/${id}`)
}

export default ManufacturerPurchaseOrderTrackingPage
