import CustomerTabLayout from './customer-tab-layout'
import CustomerInfoCards from './info-cards'
import CustomerOrdersTable from './table/orders-table'

const CustomerOverviewView = () => {
  return (
    <CustomerTabLayout activeTab='/customer/overview'>
      <CustomerInfoCards />
      <CustomerOrdersTable />
    </CustomerTabLayout>
  )
}

export default CustomerOverviewView
