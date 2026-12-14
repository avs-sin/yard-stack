import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'
import { DISTRIBUTOR_MANUFACTURERS_HREF } from '@/lib/distributor-manufacturers'

const VendorCreatePage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(DISTRIBUTOR_MANUFACTURERS_HREF)
  if (session.role === 'manufacturer') redirect('/manufacturer')
  redirect('/vendor')
}

export default VendorCreatePage
