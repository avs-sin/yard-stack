// Component Imports
import AddressCard from './address-card'
import CustomerDetails from './customer-details'
import OrderHeader from './order-header'
import OrderItemsTable from './order-items-table'
import ShippingActivity from './shipping-activity'

const ukAddress = `45 Roker Terrace\nLatheronwheel\nKW5 8NW, London\nUK`

const OrderDetailsView = () => {
  return (
    <div className='space-y-6'>
      <OrderHeader />
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-2'>
          <OrderItemsTable />
          <ShippingActivity />
        </div>
        <div className='space-y-6'>
          <CustomerDetails />
          <AddressCard title='Shipping Address' address={ukAddress} />
          <AddressCard
            title='Billing address'
            address={ukAddress}
            cardInfo={{ type: 'Mastercard', number: '******4291' }}
          />
        </div>
      </div>
    </div>
  )
}

export default OrderDetailsView
