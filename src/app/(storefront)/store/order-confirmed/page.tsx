import { redirect } from 'next/navigation'

const OrderConfirmedPage = () => {
  redirect('/store/account/orders')
}

export default OrderConfirmedPage
