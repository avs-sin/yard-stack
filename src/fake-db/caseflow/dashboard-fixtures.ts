import { formatCents } from '@/domain/money'
import { vendorOrderToOrder } from '@/fake-db/caseflow/adapters'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { ghostSkus, ghostVendorOrders } from '@/lib/caseflow-ghost'
import type { CaseflowState, ShippingStatus, VendorOrder } from '@/types/caseflow'
import type { Order } from '@/types/order'

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const

export type CustomerOverviewOrder = {
  id: number
  order: number
  date: string
  status: ShippingStatus
  spent: string
}

export type DashboardShipment = {
  sender: string
  senderContent: string
  receiver: string
  receiverContent: string
}

function restaurantOrders(state: CaseflowState) {
  return ghostVendorOrders(state).filter(order => order.retailerId === CASEFLOW_IDS.retailer)
}

function totalCents(orders: VendorOrder[]) {
  return orders.reduce((sum, order) => sum + order.totalCents, 0)
}

function weekdayUtc(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })
}

function monthUtc(iso: string) {
  return new Date(iso).getUTCMonth()
}

function yearUtc(iso: string) {
  return new Date(iso).getUTCFullYear()
}

function formatAddress(location: {
  addressLine: string
  city: string
  state: string
  postalCode: string
}) {
  return `${location.addressLine}, ${location.city}, ${location.state} ${location.postalCode}`
}

function shipmentFromOrder(
  order: VendorOrder,
  state: CaseflowState
): DashboardShipment {
  const distributor = state.companies.find(company => company.id === CASEFLOW_IDS.distributor)
  const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)
  const shipFrom = state.locations.find(location => location.id === CASEFLOW_IDS.locationDistributor)
  const shipTo = state.locations.find(location => location.id === CASEFLOW_IDS.locationRetailer)

  return {
    sender: distributor?.name ?? 'Next Wave Beverage',
    senderContent: shipFrom ? formatAddress(shipFrom) : 'Warehouse',
    receiver: retailer?.name ?? 'Tuscan Cove',
    receiverContent: `${shipTo ? formatAddress(shipTo) : 'Delivery'} · #${order.orderNumber} · ${order.shippingStatus}`
  }
}

export function getCaseflowListOrders(state: CaseflowState = createCaseflowSeed()): Order[] {
  return restaurantOrders(state)
    .slice()
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt))
    .map(vendorOrderToOrder)
}

export function getCustomerOverviewOrders(state: CaseflowState = createCaseflowSeed()): CustomerOverviewOrder[] {
  return restaurantOrders(state)
    .slice()
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt))
    .map((order, index) => {
      const created = new Date(order.createdAt)

      return {
        id: index + 1,
        order: Number(order.orderNumber.replace(/\D/g, '')) || index + 1,
        date: created.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
        status: order.shippingStatus,
        spent: formatCents(order.totalCents)
      }
    })
}

export function getDashboardOrderCount(state: CaseflowState = createCaseflowSeed()) {
  return restaurantOrders(state).length
}

export function getDashboardFulfillmentTabs(state: CaseflowState = createCaseflowSeed()) {
  const orders = restaurantOrders(state)
  const pending = orders.filter(order => order.shippingStatus === 'Pending').length
  const inProgress = orders.filter(
    order => order.shippingStatus === 'Dispatched' || order.shippingStatus === 'Out for Delivery'
  ).length
  const complete = orders.filter(order => order.shippingStatus === 'Delivered').length
  const total = Math.max(orders.length, 1)

  return [
    {
      name: 'Packed',
      value: 'packed',
      contentData: [
        { label: 'Packing Pending', value: pending, progress: Math.round((pending / total) * 100) },
        { label: 'Packing in Progress', value: inProgress, progress: Math.round((inProgress / total) * 100) },
        { label: 'Packing Complete', value: complete, progress: Math.round((complete / total) * 100) }
      ]
    },
    {
      name: 'Shipped',
      value: 'shipped',
      contentData: [
        { label: 'Shipping Pending', value: pending, progress: Math.round((pending / total) * 100) },
        { label: 'Shipping in Progress', value: inProgress, progress: Math.round((inProgress / total) * 100) },
        { label: 'Shipping Complete', value: complete, progress: Math.round((complete / total) * 100) }
      ]
    },
    {
      name: 'Received',
      value: 'received',
      contentData: [
        { label: 'Receiving Pending', value: pending + inProgress, progress: Math.round(((pending + inProgress) / total) * 100) },
        { label: 'Receiving in Progress', value: 0, progress: 0 },
        { label: 'Receiving Complete', value: complete, progress: Math.round((complete / total) * 100) }
      ]
    }
  ]
}

export function getDashboardOrderTabs(state: CaseflowState = createCaseflowSeed()) {
  const orders = restaurantOrders(state)
  const pending = orders.filter(order => order.shippingStatus === 'Pending')
  const shipping = orders.filter(
    order => order.shippingStatus === 'Dispatched' || order.shippingStatus === 'Out for Delivery'
  )

  return {
    inProgressCount: pending.length + shipping.length,
    tabs: [
      { name: 'New', value: 'new', content: pending.map(order => shipmentFromOrder(order, state)) },
      { name: 'Pending', value: 'pending', content: pending.map(order => shipmentFromOrder(order, state)) },
      { name: 'Shipping', value: 'shipping', content: shipping.map(order => shipmentFromOrder(order, state)) }
    ]
  }
}

export function getEarningInsights(state: CaseflowState = createCaseflowSeed()) {
  const orders = restaurantOrders(state)
  const july = orders.filter(order => yearUtc(order.createdAt) === 2026 && monthUtc(order.createdAt) === 6)
  const august = orders.filter(order => yearUtc(order.createdAt) === 2026 && monthUtc(order.createdAt) === 7)
  const grandTotal = totalCents(orders)
  const julyTotal = totalCents(july)
  const augustTotal = totalCents(august)
  const byWeekday = Object.fromEntries(WEEKDAYS.map(day => [day, 0])) as Record<(typeof WEEKDAYS)[number], number>

  for (const order of orders) {
    const day = weekdayUtc(order.createdAt) as (typeof WEEKDAYS)[number]

    if (day in byWeekday) byWeekday[day] += order.totalCents / 100
  }

  const peak = Math.max(...Object.values(byWeekday), 1)

  const changePercentage =
    julyTotal === 0 ? 0 : Math.round(((augustTotal - julyTotal) / julyTotal) * 100)

  return {
    totalEarning: formatCents(grandTotal),
    changePercentage: Math.abs(changePercentage),
    trend: (augustTotal >= julyTotal ? 'up' : 'down') as 'up' | 'down',
    description: 'Tuscan Cove restaurant restocks from Next Wave Beverage in July and August 2026.',
    chartData: WEEKDAYS.map(day => ({
      day,
      earning: Number(byWeekday[day].toFixed(2)),
      fill:
        byWeekday[day] === peak
          ? 'var(--primary)'
          : 'color-mix(in oklab, var(--primary) 20%, transparent)'
    })),
    statData: [
      { title: 'Total', amount: formatCents(grandTotal), progress: 100 },
      {
        title: 'July',
        amount: formatCents(julyTotal),
        progress: grandTotal === 0 ? 0 : Math.round((julyTotal / grandTotal) * 100)
      },
      {
        title: 'August',
        amount: formatCents(augustTotal),
        progress: grandTotal === 0 ? 0 : Math.round((augustTotal / grandTotal) * 100)
      }
    ]
  }
}

export function getOrderListStats(state: CaseflowState = createCaseflowSeed()) {
  const orders = restaurantOrders(state)

  return [
    { label: 'Pending shipment', value: String(orders.filter(order => order.shippingStatus === 'Pending').length) },
    { label: 'Delivered', value: String(orders.filter(order => order.shippingStatus === 'Delivered').length) },
    { label: 'Dispatched', value: String(orders.filter(order => order.shippingStatus === 'Dispatched').length) },
    { label: 'Paid', value: String(orders.filter(order => order.paymentStatus === 'Paid').length) }
  ]
}

export function getProductListStats(state: CaseflowState = createCaseflowSeed()) {
  const skus = ghostSkus(state)
  const published = skus.filter(sku => sku.publicationStatus === 'Published').length
  const inStock = skus.filter(sku => sku.stockStatus === 'In Stock').length
  const outOfStock = skus.filter(sku => sku.stockStatus === 'Out of Stock').length
  const orders = restaurantOrders(state)

  return [
    { label: 'Published SKUs', value: String(published), detail: `${inStock} in stock` },
    { label: 'Restaurant orders', value: String(orders.length), detail: formatCents(totalCents(orders)) },
    { label: 'Out of stock', value: String(outOfStock), detail: 'Catalog SKUs' },
    { label: 'July–August total', value: formatCents(totalCents(orders)), detail: `${orders.length} restocks` }
  ]
}

export function getCustomerListStats(state: CaseflowState = createCaseflowSeed()) {
  const orders = restaurantOrders(state)
  const spent = totalCents(orders)
  const average = orders.length === 0 ? 0 : Math.round(spent / orders.length)

  return [
    { label: 'Restaurant accounts', value: '1' },
    { label: 'Average order', value: formatCents(average) },
    { label: 'Active accounts', value: '1' },
    { label: 'Orders', value: String(orders.length) }
  ]
}

export function getVendorListStats(state: CaseflowState = createCaseflowSeed()) {
  const manufacturers = state.companies.filter(company => company.kind === 'manufacturer')
  const inTransit = restaurantOrders(state).filter(
    order => order.shippingStatus === 'Dispatched' || order.shippingStatus === 'Out for Delivery'
  ).length

  return [
    { label: 'Manufacturers', value: String(manufacturers.length) },
    { label: 'Restaurant spend', value: formatCents(totalCents(restaurantOrders(state))) },
    { label: 'On delivery', value: String(inTransit) },
    { label: 'Assigned SKUs', value: String(ghostSkus(state).length) }
  ]
}

export function getCustomerAccountSummary(state: CaseflowState = createCaseflowSeed()) {
  const orders = restaurantOrders(state)
  const first = orders.slice().sort((left, right) => left.createdAt.localeCompare(right.createdAt))[0]

  return {
    customerId: 1001,
    orderCount: orders.length,
    totalSpent: formatCents(totalCents(orders)),
    since: first
      ? new Date(first.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC'
        })
      : 'Jul 8, 2026'
  }
}

export function getCasesSoldBySku(state: CaseflowState = createCaseflowSeed()) {
  const sold = new Map<string, number>()

  for (const order of restaurantOrders(state)) {
    for (const line of order.lines) {
      sold.set(line.skuId, (sold.get(line.skuId) ?? 0) + line.caseQuantity)
    }
  }

  return sold
}
