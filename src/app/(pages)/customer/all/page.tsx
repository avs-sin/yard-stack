import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'
import { DISTRIBUTOR_VENDORS_HREF } from '@/lib/distributor-vendors'

const CustomerAllPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(DISTRIBUTOR_VENDORS_HREF)
  if (session.role === 'manufacturer') redirect('/manufacturer')
  redirect('/vendor')
}

export default CustomerAllPage
