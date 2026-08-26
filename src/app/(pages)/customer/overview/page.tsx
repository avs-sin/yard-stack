import { redirect } from 'next/navigation'

import ContentCard from '@/components/layout/content-card'
import { DISTRIBUTOR_VENDOR_FIXTURE_ID, vendorAccountHref } from '@/lib/distributor-vendors'
import { getCaseflowSession } from '@/lib/caseflow-session'
import CustomerOverviewView from '@/views/pages/customer/customer-overview'

const CustomerOverviewPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(vendorAccountHref(DISTRIBUTOR_VENDOR_FIXTURE_ID))

  return (
    <ContentCard>
      <CustomerOverviewView />
    </ContentCard>
  )
}

export default CustomerOverviewPage
