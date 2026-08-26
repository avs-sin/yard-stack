import { formatCents } from '@/domain/money'
import type { CaseflowSession, CaseflowState } from '@/types/caseflow'
import type { BannerStat } from '@/components/layout/pages-shell'

export function getPortalBanner(session: CaseflowSession, state: CaseflowState) {
  if (session.role === 'vendor') {
    const vendor = state.companies.find(company => company.id === session.actorId)
    const orders = state.orders.filter(order => order.retailerId === session.actorId)

    return {
      title: vendor?.name ?? 'Vendor dashboard',
      subtitle: 'Catalog, cart, and your orders',
      stats: [
        { label: 'Cart', value: String(state.cart.lines.length) },
        { label: 'Orders', value: String(orders.length) },
        { label: 'Catalog', value: String(state.skus.filter(sku => sku.publicationStatus === 'Published').length) },
        { label: 'Total', value: formatCents(orders.reduce((sum, order) => sum + order.totalCents, 0)) }
      ] satisfies BannerStat[]
    }
  }

  if (session.role === 'manufacturer') {
    const pos = state.purchaseOrders.filter(po => po.manufacturerId === session.actorId)

    return {
      title: 'Manufacturer dashboard',
      subtitle: 'Assigned SKUs and purchase orders',
      stats: [
        { label: 'SKUs', value: String(state.skus.filter(sku => sku.manufacturerId === session.actorId).length) },
        { label: 'POs', value: String(pos.length) },
        { label: 'Pending', value: String(pos.filter(po => po.shippingStatus === 'Pending').length) },
        {
          label: 'Published',
          value: String(
            state.skus.filter(sku => sku.manufacturerId === session.actorId && sku.publicationStatus === 'Published')
              .length
          )
        }
      ] satisfies BannerStat[]
    }
  }

  return {
    title: 'Distributor dashboard',
    subtitle: 'Orders, catalog, and accounts',
    stats: [
      { label: 'Orders', value: String(state.orders.length) },
      { label: 'Products', value: String(state.skus.length) },
      { label: 'Vendors', value: String(state.companies.filter(company => company.kind === 'retailer').length) },
      {
        label: 'Manufacturers',
        value: String(state.companies.filter(company => company.kind === 'manufacturer').length)
      }
    ] satisfies BannerStat[]
  }
}
