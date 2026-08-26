import { formatCents } from '@/domain/money'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { skuImageSrc } from '@/fake-db/caseflow/sku-images'
import { ghostPurchaseOrders, ghostSkus, ghostVendorOrders } from '@/lib/caseflow-ghost'
import { MANUFACTURER_COMPANY_EMAIL, MANUFACTURER_COMPANY_NAME } from '@/lib/caseflow-brand'

function monthUtc(iso: string) {
  return new Date(iso).getUTCMonth()
}

function yearUtc(iso: string) {
  return new Date(iso).getUTCFullYear()
}

export function getGhostManufacturerProfile() {
  const state = createCaseflowSeed()
  const skus = ghostSkus(state)
  const orders = ghostVendorOrders(state)
  const purchaseOrders = ghostPurchaseOrders(state)
  const july = orders.filter(order => yearUtc(order.createdAt) === 2026 && monthUtc(order.createdAt) === 6)
  const august = orders.filter(order => yearUtc(order.createdAt) === 2026 && monthUtc(order.createdAt) === 7)
  const julyCents = july.reduce((sum, order) => sum + order.totalCents, 0)
  const augustCents = august.reduce((sum, order) => sum + order.totalCents, 0)
  const totalCents = orders.reduce((sum, order) => sum + order.totalCents, 0)
  const location = state.locations.find(item => item.id === CASEFLOW_IDS.locationGhost)

  return {
    name: MANUFACTURER_COMPANY_NAME,
    email: MANUFACTURER_COMPANY_EMAIL,
    about: `${MANUFACTURER_COMPANY_NAME} ready-to-drink energy flavors distributed by Next Wave Beverage to Tuscan Cove. Catalog is limited to the six existing SKUs.`,
    productCount: skus.length,
    orderCount: purchaseOrders.length,
    revenue: formatCents(totalCents),
    recentProducts: skus.slice(0, 4).map(sku => ({
      name: sku.productName,
      desc: sku.description ?? `${sku.brand} · ${sku.packConfiguration} · ${sku.unitSize}`,
      price: formatCents(sku.casePriceCents),
      original: sku.packConfiguration,
      image: skuImageSrc(sku.id, sku.image)
    })),
    chartData: [
      { month: 'Jul', revenue: Number((julyCents / 100).toFixed(2)) },
      { month: 'Aug', revenue: Number((augustCents / 100).toFixed(2)) }
    ],
    salesMetrics: [
      { label: 'July', value: formatCents(julyCents) },
      { label: 'August', value: formatCents(augustCents) },
      { label: 'Purchase orders', value: String(purchaseOrders.length) },
      { label: 'Pending', value: String(purchaseOrders.filter(po => po.shippingStatus === 'Pending').length) }
    ],
    contact: [
      { label: 'Company', value: MANUFACTURER_COMPANY_NAME },
      { label: 'Email', value: MANUFACTURER_COMPANY_EMAIL },
      { label: 'Ship-from', value: location?.name ?? `${MANUFACTURER_COMPANY_NAME} ship-from` },
      { label: 'Region', value: location ? `${location.city}, ${location.state}` : 'CA' }
    ],
    categories: ['Energy Drinks', 'RTD', MANUFACTURER_COMPANY_NAME]
  }
}
