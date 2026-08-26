// Type Imports
import type { Customer } from '@/types/customer'

import CustomerStatsCards from './stats-cards'
import CustomerTable from './table/customer-table'

// Props
type Props = { customers: Customer[] }

const CustomerAllView = ({ customers }: Props) => {
  return (
    <div className='space-y-6'>
      <CustomerStatsCards />
      <CustomerTable data={customers} />
    </div>
  )
}

export default CustomerAllView
