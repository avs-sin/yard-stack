import { redirect } from 'next/navigation'

import { getCustomers } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { DISTRIBUTOR_VENDORS_HREF } from '@/lib/distributor-vendors'
import { getCaseflowSession } from '@/lib/caseflow-session'
import CustomerAllView from '@/views/pages/customer/customer-all'

const CustomerAllPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect(DISTRIBUTOR_VENDORS_HREF)

  const customers = await getCustomers()

  return (
    <ContentCard>
      <CustomerAllView customers={customers} />
    </ContentCard>
  )
}

export default CustomerAllPage
