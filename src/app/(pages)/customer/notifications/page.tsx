import { redirect } from 'next/navigation'

import ContentCard from '@/components/layout/content-card'
import { DISTRIBUTOR_VENDOR_FIXTURE_ID, vendorAccountHref } from '@/lib/distributor-vendors'
import { getCaseflowSession } from '@/lib/caseflow-session'
import CustomerNotificationsView from '@/views/pages/customer/customer-notifications'

const CustomerNotificationsPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') {
    redirect(vendorAccountHref(DISTRIBUTOR_VENDOR_FIXTURE_ID, 'notifications'))
  }

  return (
    <ContentCard>
      <CustomerNotificationsView />
    </ContentCard>
  )
}

export default CustomerNotificationsPage
