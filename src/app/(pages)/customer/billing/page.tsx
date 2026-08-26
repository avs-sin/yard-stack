import { redirect } from 'next/navigation'

import ContentCard from '@/components/layout/content-card'
import { DISTRIBUTOR_VENDOR_FIXTURE_ID, vendorAccountHref } from '@/lib/distributor-vendors'
import { getCaseflowSession } from '@/lib/caseflow-session'
import CustomerBillingView from '@/views/pages/customer/customer-billing'

const CustomerBillingPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(vendorAccountHref(DISTRIBUTOR_VENDOR_FIXTURE_ID, 'billing'))

  return (
    <ContentCard>
      <CustomerBillingView />
    </ContentCard>
  )
}

export default CustomerBillingPage
