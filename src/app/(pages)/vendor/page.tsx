import { getCaseflowProducts, getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import { requireRole } from '@/lib/caseflow-guard'
import { getDashboardStatistics, getPopularProducts } from '@/lib/caseflow-dashboard-data'
import CommerceDashboard from '@/views/pages/caseflow/commerce-dashboard'
import VendorTabLayout from '@/views/pages/vendor/vendor-tab-layout'

const VendorDashboardPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const { session, state } = await getCaseflowSnapshot()
  const products = await getCaseflowProducts()

  return (
    <VendorTabLayout>
      <CommerceDashboard
        products={products}
        statistics={getDashboardStatistics(session, state)}
        popularProducts={getPopularProducts(state)}
        mode='catalog'
      />
    </VendorTabLayout>
  )
}

export default VendorDashboardPage
