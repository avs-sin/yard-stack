import { getVendors } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import VendorListView from '@/views/pages/vendor/vendor-list'

const DistributorManufacturersPage = async () => {
  const vendors = await getVendors()

  return (
    <ContentCard>
      <VendorListView vendors={vendors} kind='manufacturers' />
    </ContentCard>
  )
}

export default DistributorManufacturersPage
