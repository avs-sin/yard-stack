import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'
import {
  DISTRIBUTOR_MANUFACTURER_FIXTURE_ID,
  manufacturerRecordHref
} from '@/lib/distributor-manufacturers'

const VendorDetailsPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') {
    redirect(manufacturerRecordHref(DISTRIBUTOR_MANUFACTURER_FIXTURE_ID))
  }
  if (session.role === 'manufacturer') redirect('/manufacturer')
  redirect('/vendor/account')
}

export default VendorDetailsPage
