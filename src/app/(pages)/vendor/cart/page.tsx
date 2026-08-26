import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import ContentCard from '@/components/layout/content-card'
import { requireRole } from '@/lib/caseflow-guard'
import CartPage from '@/views/pages/caseflow/cart-page'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorCartPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const { state } = await getCaseflowSnapshot()

  return (
    <VendorTabLayout>
      <ContentCard>
        <CartPage cart={state.cart} skus={state.skus} />
      </ContentCard>
    </VendorTabLayout>
  )
}

export default VendorCartPage
