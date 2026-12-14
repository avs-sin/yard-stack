import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'

const DiscountCouponsPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products')
  if (session.role === 'manufacturer') redirect('/manufacturer/products')
  redirect('/vendor/catalog')
}

export default DiscountCouponsPage
