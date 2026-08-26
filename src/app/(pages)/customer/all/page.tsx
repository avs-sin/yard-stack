// Server Action Imports
import { getCustomers } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import CustomerAllView from '@/views/pages/customer/customer-all'

const CustomerAllPage = async () => {
  const customers = await getCustomers()

  return (
    <ContentCard>
      <CustomerAllView customers={customers} />
    </ContentCard>
  )
}

export default CustomerAllPage
