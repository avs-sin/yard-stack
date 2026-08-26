import type { Coupon } from '@/types/coupon'

export const coupons: Coupon[] = [
  {
    id: 1,
    coupon_code: 'GHOST24',
    discount: '10%',
    type: 'Percentage',
    usage: '2/6',
    status: 'Active',
    valid_until: 'Aug 31, 2026',
    discount_icons: 'percentage',
    coupon_description: 'Ghost Energy 24-pack case discount for Tuscan Cove'
  },
  {
    id: 2,
    coupon_code: 'TUSCANCASE',
    discount: '$12',
    type: 'Fixed',
    usage: '1/6',
    status: 'Active',
    valid_until: 'Sep 30, 2026',
    discount_icons: 'gift',
    coupon_description: 'Tuscan Cove Ghost Energy case credit'
  },
  {
    id: 3,
    coupon_code: 'NEXTWAVE10',
    discount: 'Free Shipping',
    type: 'Shipping',
    usage: '0/6',
    status: 'Active',
    valid_until: 'Dec 31, 2026',
    discount_icons: 'ticket',
    coupon_description: 'Next Wave Beverage Ghost Energy delivery waiver'
  }
]
