// Type Imports
import type { Order } from '@/types/order'

// Component Imports
import OrderStatsCards from './stats-cards'
import OrderListTable from './table/order-list-table'

// Props
type Props = {
  orders: Order[]
}

const OrderListView = ({ orders }: Props) => {
  return (
    <div className='space-y-6'>
      <OrderStatsCards />
      <OrderListTable data={orders} />
    </div>
  )
}

export default OrderListView
