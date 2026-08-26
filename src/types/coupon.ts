export type CouponStatus = 'Active' | 'Expired' | 'Inactive'
export type CouponType = 'Percentage' | 'Fixed' | 'Shipping'

export type Coupon = {
  id: number
  coupon_code: string
  discount: string
  type: CouponType
  usage: string
  status: CouponStatus
  valid_until: string
  discount_icons: string
  coupon_description: string
}
