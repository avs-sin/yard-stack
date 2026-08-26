// Type Imports
import type { Coupon } from '@/types/coupon'

export const coupons: Coupon[] = [
  {
    id: 1,
    coupon_code: 'WINTER2025',
    discount: '20%',
    type: 'Percentage',
    usage: '75%',
    status: 'Active',
    valid_until: 'Jan 31, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Winter Sale'
  },
  {
    id: 2,
    coupon_code: 'WELCOME20',
    discount: '$20',
    type: 'Fixed',
    usage: '50%',
    status: 'Active',
    valid_until: 'Feb 28, 2025',
    discount_icons: 'gift',
    coupon_description: 'Welcome Offer'
  },
  {
    id: 3,
    coupon_code: 'FREESHIP2025',
    discount: 'Free Shipping',
    type: 'Shipping',
    usage: '10%',
    status: 'Active',
    valid_until: 'March 15, 2025',
    discount_icons: 'ticket',
    coupon_description: 'Free Shipping'
  },
  {
    id: 4,
    coupon_code: 'DISCOUNT50',
    discount: '50%',
    type: 'Percentage',
    usage: '100%',
    status: 'Expired',
    valid_until: 'July 30, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Flash Sale'
  },
  {
    id: 5,
    coupon_code: 'VIP2025',
    discount: '15%',
    type: 'Percentage',
    usage: '10%',
    status: 'Inactive',
    valid_until: 'Dec 31, 2025',
    discount_icons: 'star',
    coupon_description: 'VIP Member'
  },
  {
    id: 6,
    coupon_code: 'SPRING2025',
    discount: '30%',
    type: 'Percentage',
    usage: '60%',
    status: 'Active',
    valid_until: 'Apr 30, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Spring Sale'
  },
  {
    id: 7,
    coupon_code: 'NEWYEAR50',
    discount: '$50',
    type: 'Fixed',
    usage: '75%',
    status: 'Active',
    valid_until: 'Jan 1, 2025',
    discount_icons: 'gift',
    coupon_description: 'New Year Offer'
  },
  {
    id: 8,
    coupon_code: 'SUPERDEAL',
    discount: '70%',
    type: 'Percentage',
    usage: '10%',
    status: 'Expired',
    valid_until: 'Dec 31, 2024',
    discount_icons: 'percentage',
    coupon_description: 'Super Deal'
  },
  {
    id: 9,
    coupon_code: 'HOLIDAYSALE',
    discount: 'Free Shipping',
    type: 'Shipping',
    usage: '50%',
    status: 'Active',
    valid_until: 'Dec 25, 2025',
    discount_icons: 'ticket',
    coupon_description: 'Holiday Sale'
  },
  {
    id: 10,
    coupon_code: 'BIGSALE100',
    discount: '$100',
    type: 'Fixed',
    usage: '75%',
    status: 'Active',
    valid_until: 'Aug 15, 2025',
    discount_icons: 'gift',
    coupon_description: 'Big Sale'
  },
  {
    id: 11,
    coupon_code: 'SUMMER50',
    discount: '50%',
    type: 'Percentage',
    usage: '75%',
    status: 'Inactive',
    valid_until: 'June 30, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Summer Sale'
  },
  {
    id: 12,
    coupon_code: 'FALL2025',
    discount: '15%',
    type: 'Percentage',
    usage: '0%',
    status: 'Active',
    valid_until: 'Sept 15, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Fall Sale'
  },
  {
    id: 13,
    coupon_code: 'FLASH25',
    discount: '25%',
    type: 'Percentage',
    usage: '75%',
    status: 'Active',
    valid_until: 'Oct 31, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Flash Discount'
  },
  {
    id: 14,
    coupon_code: 'WINTERGIFT',
    discount: '$15',
    type: 'Fixed',
    usage: '10%',
    status: 'Expired',
    valid_until: 'Dec 31, 2024',
    discount_icons: 'gift',
    coupon_description: 'Winter Gift'
  },
  {
    id: 15,
    coupon_code: 'LOYALTY30',
    discount: '30%',
    type: 'Percentage',
    usage: '50%',
    status: 'Inactive',
    valid_until: 'Nov 30, 2025',
    discount_icons: 'star',
    coupon_description: 'Loyalty Program'
  },
  {
    id: 16,
    coupon_code: 'SPRING2026',
    discount: '25%',
    type: 'Percentage',
    usage: '75%',
    status: 'Active',
    valid_until: 'Apr 30, 2026',
    discount_icons: 'percentage',
    coupon_description: 'Spring Sale 2026'
  },
  {
    id: 17,
    coupon_code: 'WELCOME100',
    discount: '$100',
    type: 'Fixed',
    usage: '100%',
    status: 'Expired',
    valid_until: 'Dec 31, 2025',
    discount_icons: 'gift',
    coupon_description: 'Welcome Gift'
  },
  {
    id: 18,
    coupon_code: 'WINTERSALE',
    discount: '20%',
    type: 'Percentage',
    usage: '60%',
    status: 'Inactive',
    valid_until: 'Feb 15, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Winter Sale'
  },
  {
    id: 19,
    coupon_code: 'BIGDISCOUNT',
    discount: '60%',
    type: 'Percentage',
    usage: '60%',
    status: 'Active',
    valid_until: 'Aug 30, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Big Discount'
  },
  {
    id: 20,
    coupon_code: 'NEWCOUPON50',
    discount: '$50',
    type: 'Fixed',
    usage: '50%',
    status: 'Active',
    valid_until: 'Nov 10, 2025',
    discount_icons: 'gift',
    coupon_description: 'New Coupon Offer'
  },
  {
    id: 21,
    coupon_code: 'HOLIDAY2025',
    discount: '10%',
    type: 'Percentage',
    usage: '50%',
    status: 'Inactive',
    valid_until: 'Dec 25, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Holiday Special'
  },
  {
    id: 22,
    coupon_code: 'FLASHDEAL30',
    discount: '30%',
    type: 'Percentage',
    usage: '100%',
    status: 'Active',
    valid_until: 'Oct 15, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Flash Deal'
  },
  {
    id: 23,
    coupon_code: 'GREATDEAL100',
    discount: '$100',
    type: 'Fixed',
    usage: '100%',
    status: 'Expired',
    valid_until: 'Aug 30, 2024',
    discount_icons: 'gift',
    coupon_description: 'Great Deal'
  },
  {
    id: 24,
    coupon_code: 'FLASH2025',
    discount: '40%',
    type: 'Percentage',
    usage: '10%',
    status: 'Active',
    valid_until: 'Oct 31, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Flash Discount'
  },
  {
    id: 25,
    coupon_code: 'SUMMER2025',
    discount: '35%',
    type: 'Percentage',
    usage: '60%',
    status: 'Active',
    valid_until: 'Aug 31, 2025',
    discount_icons: 'percentage',
    coupon_description: 'Summer Sale'
  }
]
