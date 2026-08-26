// Server Action Imports
import { getVendors } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import VendorListView from '@/views/pages/vendor/vendor-list'

const VendorListPage = async () => {
  const vendors = await getVendors()

  return (
    <ContentCard>
      <VendorListView vendors={vendors} />
    </ContentCard>
  )
}

export default VendorListPage
