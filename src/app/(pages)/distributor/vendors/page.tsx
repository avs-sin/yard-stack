import { getCustomers } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import CustomerAllView from '@/views/pages/customer/customer-all'

const DistributorVendorsPage = async () => {
  const customers = await getCustomers()

  return (
    <ContentCard>
      <CustomerAllView customers={customers} />
    </ContentCard>
  )
}

export default DistributorVendorsPage
