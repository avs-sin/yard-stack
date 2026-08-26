import { getCaseflowProducts, getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import { requireRole } from '@/lib/caseflow-guard'
import { getDashboardStatistics, getPopularProducts } from '@/lib/caseflow-dashboard-data'
import CommerceDashboard from '@/views/pages/caseflow/commerce-dashboard'

const VendorDashboardPage = async () => {
  const denied = await requireRole('vendor')

  if (denied) return denied

  const { session, state } = await getCaseflowSnapshot()
  const products = await getCaseflowProducts()

  return (
    <CommerceDashboard
      products={products}
      statistics={getDashboardStatistics(session, state)}
      popularProducts={getPopularProducts(state)}
      mode='catalog'
    />
  )
}

export default VendorDashboardPage
