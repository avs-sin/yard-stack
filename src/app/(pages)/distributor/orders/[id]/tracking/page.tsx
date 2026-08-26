import { redirect } from 'next/navigation'

const DistributorOrderTrackingPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  redirect(`/distributor/orders/${id}`)
}

export default DistributorOrderTrackingPage
