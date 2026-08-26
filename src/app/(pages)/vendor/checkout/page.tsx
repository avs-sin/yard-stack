import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import ContentCard from '@/components/layout/content-card'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { requireRole } from '@/lib/caseflow-guard'
import CheckoutPage from '@/views/pages/caseflow/checkout-page'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorCheckoutPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const { state } = await getCaseflowSnapshot()
  const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)
  const location = state.locations.find(item => item.id === CASEFLOW_IDS.locationRetailer)

  if (!retailer || !location) {
    return <ContentCard>Checkout data is not available</ContentCard>
  }

  return (
    <VendorTabLayout>
      <ContentCard>
        <CheckoutPage
          retailer={retailer}
          cart={state.cart}
          skus={state.skus}
          location={location}
          checkout={state.checkout}
        />
      </ContentCard>
    </VendorTabLayout>
  )
}

export default VendorCheckoutPage
