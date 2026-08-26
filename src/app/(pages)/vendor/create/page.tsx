import { redirect } from 'next/navigation'

import ContentCard from '@/components/layout/content-card'
import { DISTRIBUTOR_MANUFACTURERS_HREF } from '@/lib/distributor-manufacturers'
import { getCaseflowSession } from '@/lib/caseflow-session'
import VendorCreateView from '@/views/pages/vendor/vendor-create'

const VendorCreatePage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(DISTRIBUTOR_MANUFACTURERS_HREF)

  return (
    <ContentCard>
      <VendorCreateView />
    </ContentCard>
  )
}

export default VendorCreatePage
