import ContentCard from '@/components/layout/content-card'
import { requireRole } from '@/lib/caseflow-guard'
import CustomerInfoCards from '@/views/pages/customer/customer-overview/info-cards'
import CustomerProfile from '@/views/pages/customer/customer-overview/customer-profile'
import CustomerOrdersTable from '@/views/pages/customer/customer-overview/table/orders-table'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorAccountPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  return (
    <VendorTabLayout>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
        <CustomerProfile />
        <div className='space-y-6 lg:col-span-2'>
          <CustomerInfoCards />
          <ContentCard>
            <CustomerOrdersTable />
          </ContentCard>
        </div>
      </div>
    </VendorTabLayout>
  )
}

export default VendorAccountPage
