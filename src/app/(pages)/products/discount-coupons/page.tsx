import { redirect } from 'next/navigation'

import { getCoupons } from '@/app/server/actions'
import ContentCard from '@/components/layout/content-card'
import { getCaseflowSession } from '@/lib/caseflow-session'
import DiscountCouponsView from '@/views/pages/products/discount-coupons'

const DiscountCouponsPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products')
  if (session.role === 'manufacturer') redirect('/manufacturer/products')

  const coupons = await getCoupons()

  return (
    <ContentCard>
      <DiscountCouponsView coupons={coupons} />
    </ContentCard>
  )
}

export default DiscountCouponsPage
