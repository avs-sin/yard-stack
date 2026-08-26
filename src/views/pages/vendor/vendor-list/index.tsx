import type { Vendor } from '@/types/vendor'

import VendorStatsCards from './stats-cards'
import VendorTable from './table/vendor-table'

type Props = {
  vendors: Vendor[]
  kind?: 'manufacturers'
}

const manufacturerLabels = {
  title: 'All Manufacturers',
  searchPlaceholder: 'Search Manufacturers',
  nameHeader: 'Manufacturer',
  empty: 'No manufacturers found.',
  exportPrefix: 'manufacturers',
  exportSheet: 'Manufacturers'
}

const VendorListView = ({ vendors, kind }: Props) => {
  return (
    <div className='space-y-6'>
      <VendorStatsCards />
      <VendorTable
        data={vendors}
        kind={kind}
        labels={kind === 'manufacturers' ? manufacturerLabels : undefined}
      />
    </div>
  )
}

export default VendorListView
