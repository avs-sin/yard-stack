export type OrderStatus = 'Pending' | 'Dispatched' | 'Delivered' | 'Out for Delivery' | 'Cancelled'
export type PaymentStatus = 'Paid' | 'Pending' | 'Failed' | 'Cancelled'
export type PaymentMethod = 'paypal' | 'mastercard'

export type Order = {
  id: number
  order: number | string
  customer: string
  email: string
  avatar: string
  payment: PaymentStatus
  status: OrderStatus
  spent: string
  method: PaymentMethod
  date: string
  time: string
  method_number: number
}
