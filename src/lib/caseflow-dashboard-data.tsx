import { RiBox1Line, RiShoppingCartLine, RiStoreLine, RiTruckLine } from '@remixicon/react'

import { formatCents } from '@/domain/money'
import { getCasesSoldBySku } from '@/fake-db/caseflow/dashboard-fixtures'
import { skuImageSrc } from '@/fake-db/caseflow/sku-images'
import { ghostPurchaseOrders, ghostSkus, ghostVendorOrders } from '@/lib/caseflow-ghost'
import type { CaseflowSession, CaseflowState } from '@/types/caseflow'
import type { StatisticsCardProps } from '@/views/pages/dashboard/statistics-card-03'

export function getDashboardStatistics(session: CaseflowSession, state: CaseflowState): StatisticsCardProps[] {
  const catalog = ghostSkus(state)
  const published = catalog.filter(sku => sku.publicationStatus === 'Published').length
  const outOfStock = catalog.filter(sku => sku.stockStatus === 'Out of Stock').length

  if (session.role === 'vendor') {
    const orders = ghostVendorOrders(state).filter(order => order.retailerId === session.actorId)

    return [
      {
        icon: <RiShoppingCartLine />,
        title: 'Cart lines',
        value: String(state.cart.lines.length),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Current cart'
      },
      {
        icon: <RiBox1Line />,
        title: 'My orders',
        value: String(orders.length),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Vendor orders'
      },
      {
        icon: <RiTruckLine />,
        title: 'Paid orders',
        value: String(orders.filter(order => order.paymentStatus === 'Paid').length),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Payment status'
      },
      {
        icon: <RiStoreLine />,
        title: 'Order total',
        value: formatCents(orders.reduce((sum, order) => sum + order.totalCents, 0)),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Historical totals'
      }
    ]
  }

  if (session.role === 'manufacturer') {
    const pos = ghostPurchaseOrders(state).filter(po => po.manufacturerId === session.actorId)

    return [
      {
        icon: <RiBox1Line />,
        title: 'Assigned products',
        value: String(ghostSkus(state).filter(sku => sku.manufacturerId === session.actorId).length),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Own SKUs'
      },
      {
        icon: <RiStoreLine />,
        title: 'Published',
        value: String(
          ghostSkus(state).filter(sku => sku.manufacturerId === session.actorId && sku.publicationStatus === 'Published')
            .length
        ),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Catalog status'
      },
      {
        icon: <RiShoppingCartLine />,
        title: 'Purchase orders',
        value: String(pos.length),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Own POs'
      },
      {
        icon: <RiTruckLine />,
        title: 'Pending POs',
        value: String(pos.filter(po => po.shippingStatus === 'Pending').length),
        trend: 'up',
        changePercentage: 'Fixture',
        badgeContent: 'Pre-shipment'
      }
    ]
  }

  return [
    {
      icon: <RiShoppingCartLine />,
      title: 'Total orders',
      value: String(ghostVendorOrders(state).length),
      trend: 'up',
      changePercentage: 'Fixture',
      badgeContent: 'Vendor orders'
    },
    {
      icon: <RiTruckLine />,
      title: 'Pending orders',
      value: String(ghostVendorOrders(state).filter(order => order.shippingStatus === 'Pending').length),
      trend: 'up',
      changePercentage: 'Fixture',
      badgeContent: 'Shipping'
    },
    {
      icon: <RiBox1Line />,
      title: 'Published Ghost Energy',
      value: String(published),
      trend: 'up',
      changePercentage: 'Fixture',
      badgeContent: `${outOfStock} out of stock`
    },
    {
      icon: <RiStoreLine />,
      title: 'Accounts',
      value: String(state.companies.filter(company => company.kind !== 'distributor').length),
      trend: 'up',
      changePercentage: 'Fixture',
      badgeContent: 'Vendors + manufacturers'
    }
  ]
}

export function getPopularProducts(state: CaseflowState) {
  const sold = getCasesSoldBySku(state)

  return ghostSkus(state)
    .filter(sku => (sold.get(sku.id) ?? 0) > 0)
    .sort((left, right) => (sold.get(right.id) ?? 0) - (sold.get(left.id) ?? 0))
    .slice(0, 5)
    .map(sku => ({
      img: skuImageSrc(sku.id, sku.image),
      productName: sku.productName,
      price: formatCents(sku.casePriceCents),
      visits: `${sold.get(sku.id)} cases`
    }))
}
