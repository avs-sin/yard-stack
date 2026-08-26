// Type Imports
import type { Vendor } from '@/types/vendor'

// Component Imports
import VendorStatsCards from './stats-cards'
import VendorTable from './table/vendor-table'

// Props
type Props = { vendors: Vendor[] }

const VendorListView = ({ vendors }: Props) => {
  return (
    <div className='space-y-6'>
      <VendorStatsCards />
      <VendorTable data={vendors} />
    </div>
  )
}

export default VendorListView
