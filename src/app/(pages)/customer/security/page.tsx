import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'
import { DISTRIBUTOR_VENDOR_FIXTURE_ID, vendorAccountHref } from '@/lib/distributor-vendors'

const CustomerSecurityPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(vendorAccountHref(DISTRIBUTOR_VENDOR_FIXTURE_ID, 'security'))
  if (session.role === 'manufacturer') redirect('/manufacturer')
  redirect('/vendor/account')
}

export default CustomerSecurityPage
