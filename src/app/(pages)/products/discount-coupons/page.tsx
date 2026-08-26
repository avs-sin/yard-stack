// Server Action Imports
import { getCoupons } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import DiscountCouponsView from '@/views/pages/products/discount-coupons'

const DiscountCouponsPage = async () => {
  const coupons = await getCoupons()

  return (
    <ContentCard>
      <DiscountCouponsView coupons={coupons} />
    </ContentCard>
  )
}

export default DiscountCouponsPage
