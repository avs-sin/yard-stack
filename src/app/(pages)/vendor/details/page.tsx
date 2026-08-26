import { redirect } from 'next/navigation'

import ContentCard from '@/components/layout/content-card'
import {
  DISTRIBUTOR_MANUFACTURER_FIXTURE_ID,
  manufacturerRecordHref
} from '@/lib/distributor-manufacturers'
import { getCaseflowSession } from '@/lib/caseflow-session'
import VendorDetailsView from '@/views/pages/vendor/vendor-details'

const VendorDetailsPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') {
    redirect(manufacturerRecordHref(DISTRIBUTOR_MANUFACTURER_FIXTURE_ID))
  }

  return (
    <ContentCard>
      <VendorDetailsView />
    </ContentCard>
  )
}

export default VendorDetailsPage
