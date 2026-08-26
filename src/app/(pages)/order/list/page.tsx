import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'

const OrderListPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/orders')
  if (session.role === 'manufacturer') redirect('/manufacturer/purchase-orders')
  redirect('/vendor/orders')
}

export default OrderListPage
