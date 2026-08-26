// Component Imports
import AdditionalInfo from './additional-info'
import OrderActivity from './order-activity'
import OrderInfo from './order-info'
import TrackingOrderItemsTable from './order-items-table'

const OrderTrackingView = () => {
  return (
    <div className='space-y-6'>
      <OrderInfo />
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <OrderActivity />
        <TrackingOrderItemsTable />
      </div>
      <AdditionalInfo />
    </div>
  )
}

export default OrderTrackingView
