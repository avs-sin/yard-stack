// Type Imports
import type { Coupon } from '@/types/coupon'

import AddCouponSheet from './add-coupon-sheet'
import DiscountCharts from './discount-charts'
import CouponStatsCards from './stats-cards'
import CouponsTable from './table/coupons-table'

// Props
type Props = {
  coupons: Coupon[]
}

const DiscountCouponsView = ({ coupons }: Props) => {
  return (
    <div className='space-y-6'>
      <CouponStatsCards />
      <DiscountCharts />
      <CouponsTable data={coupons} />
      <AddCouponSheet />
    </div>
  )
}

export default DiscountCouponsView
