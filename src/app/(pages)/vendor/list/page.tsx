import { redirect } from 'next/navigation'

import { getVendors } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { DISTRIBUTOR_MANUFACTURERS_HREF } from '@/lib/distributor-manufacturers'
import { getCaseflowSession } from '@/lib/caseflow-session'
import VendorListView from '@/views/pages/vendor/vendor-list'

const VendorListPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(DISTRIBUTOR_MANUFACTURERS_HREF)

  const vendors = await getVendors()

  return (
    <ContentCard>
      <VendorListView vendors={vendors} />
    </ContentCard>
  )
}

export default VendorListPage
