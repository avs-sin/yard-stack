import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'

const OrderTrackingPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/orders/5434')
  if (session.role === 'manufacturer') redirect('/manufacturer/purchase-orders/5434-GHOST')
  redirect('/vendor/orders/5434')
}

export default OrderTrackingPage
