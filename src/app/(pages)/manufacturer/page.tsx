import { getCaseflowProducts, getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import CommerceDashboard from '@/views/pages/caseflow/commerce-dashboard'
import { getDashboardStatistics, getPopularProducts } from '@/lib/caseflow-dashboard-data'

const ManufacturerDashboardPage = async () => {
  const { session, state } = await getCaseflowSnapshot()
  const products = await getCaseflowProducts()

  return (
    <CommerceDashboard
      products={products}
      statistics={getDashboardStatistics(session, state)}
      popularProducts={getPopularProducts(state)}
      mode='supplier'
    />
  )
}

export default ManufacturerDashboardPage
