import { redirect } from 'next/navigation'

const CartPage = () => {
  redirect('/store/checkout')
}

export default CartPage
