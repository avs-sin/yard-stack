import { formatCents } from '@/domain/money'
import { ghostPurchaseOrders, ghostSkus, ghostVendorOrders } from '@/lib/caseflow-ghost'
import { DISTRIBUTOR_COMPANY_NAME, MANUFACTURER_COMPANY_NAME, VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'
import type { CaseflowSession, CaseflowState } from '@/types/caseflow'
import type { BannerStat } from '@/components/layout/pages-shell'

export function getPortalBanner(session: CaseflowSession, state: CaseflowState) {
  if (session.role === 'vendor') {
    const vendor = state.companies.find(company => company.id === session.actorId)
    const orders = ghostVendorOrders(state).filter(order => order.retailerId === session.actorId)
    const catalog = ghostSkus(state).filter(sku => sku.publicationStatus === 'Published')

    return {
      title: vendor?.name ?? VENDOR_COMPANY_NAME,
      subtitle: `Buying ${MANUFACTURER_COMPANY_NAME} from ${DISTRIBUTOR_COMPANY_NAME}`,
      stats: [
        { label: 'Cart', value: String(state.cart.lines.length) },
        { label: 'Orders', value: String(orders.length) },
        { label: 'Catalog', value: String(catalog.length) },
        { label: 'Total', value: formatCents(orders.reduce((sum, order) => sum + order.totalCents, 0)) }
      ] satisfies BannerStat[]
    }
  }

  if (session.role === 'store') {
    const orders = ghostVendorOrders(state).filter(order => order.retailerId === session.actorId)

    return {
      title: 'Next Wave Store',
      subtitle: `Tuscan Cove account orders from ${DISTRIBUTOR_COMPANY_NAME}`,
      stats: [
        { label: 'Orders', value: String(orders.length) },
        { label: 'Shop SKUs', value: String(state.skus.filter(sku => sku.publicationStatus !== 'Inactive').length) },
        { label: 'Ghost SKUs', value: String(ghostSkus(state).length) },
        { label: 'Total', value: formatCents(orders.reduce((sum, order) => sum + order.totalCents, 0)) }
      ] satisfies BannerStat[]
    }
  }

  if (session.role === 'manufacturer') {
    const manufacturer = state.companies.find(company => company.id === session.actorId)
    const skus = ghostSkus(state).filter(sku => sku.manufacturerId === session.actorId)
    const pos = ghostPurchaseOrders(state).filter(po => po.manufacturerId === session.actorId)

    return {
      title: manufacturer?.name ?? MANUFACTURER_COMPANY_NAME,
      subtitle: `${MANUFACTURER_COMPANY_NAME} SKUs and matching purchase orders`,
      stats: [
        { label: 'SKUs', value: String(skus.length) },
        { label: 'POs', value: String(pos.length) },
        { label: 'Pending', value: String(pos.filter(po => po.shippingStatus === 'Pending').length) },
        {
          label: 'Published',
          value: String(skus.filter(sku => sku.publicationStatus === 'Published').length)
        }
      ] satisfies BannerStat[]
    }
  }

  const skus = ghostSkus(state)
  const orders = ghostVendorOrders(state)

  return {
    title: DISTRIBUTOR_COMPANY_NAME,
    subtitle: `Distributing ${MANUFACTURER_COMPANY_NAME} to ${VENDOR_COMPANY_NAME}`,
    stats: [
      { label: 'Orders', value: String(orders.length) },
      { label: 'Products', value: String(skus.length) },
      { label: 'Vendors', value: String(state.companies.filter(company => company.kind === 'retailer').length) },
      {
        label: 'Manufacturers',
        value: String(state.companies.filter(company => company.kind === 'manufacturer').length)
      }
    ] satisfies BannerStat[]
  }
}
