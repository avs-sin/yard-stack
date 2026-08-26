'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

import { placeOrder } from '@/domain/place-order'
import { isOrderable } from '@/domain/sku'
import {
  manufacturerToVendor,
  purchaseOrderToOrder,
  retailerToCustomer,
  skuToProduct,
  vendorOrderToOrder
} from '@/fake-db/caseflow/adapters'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { api, getConvexClient } from '@/lib/convex-server'
import { ghostPurchaseOrders, ghostSkus, ghostVendorOrders, isGhostSku } from '@/lib/caseflow-ghost'
import {
  CASEFLOW_SESSION_COOKIE,
  getCaseflowSession,
  ROLE_ACTORS
} from '@/lib/caseflow-session'
import type { CaseflowRole, CaseflowState, ShippingStatus } from '@/types/caseflow'
import type { Customer } from '@/types/customer'
import type { Order } from '@/types/order'
import type { Product } from '@/types/product'
import type { Vendor } from '@/types/vendor'

function revalidatePortals() {
  revalidatePath('/', 'layout')
}

async function writeSessionCookie(role: CaseflowRole) {
  const store = await cookies()

  store.set(
    CASEFLOW_SESSION_COOKIE,
    JSON.stringify({ role, actorId: ROLE_ACTORS[role] }),
    { path: '/', sameSite: 'lax' }
  )
}

async function ensureConvexSeeded() {
  const client = getConvexClient()
  const seeded = await client.query(api.caseflow.hasSeed, {})

  if (seeded) return client

  const seed = createCaseflowSeed()

  await client.mutation(api.caseflow.ensureSeeded, {
    seed: {
      ...seed,
      session: { role: 'distributor' as const, actorId: ROLE_ACTORS.distributor }
    }
  })

  return client
}

export async function setCaseflowRole(role: CaseflowRole) {
  const client = await ensureConvexSeeded()

  await writeSessionCookie(role)
  await client.mutation(api.caseflow.setSession, { role, actorId: ROLE_ACTORS[role] })
  revalidatePortals()

  if (role === 'distributor') return '/distributor'
  if (role === 'vendor') return '/vendor'
  if (role === 'store') return '/store'

  return '/manufacturer'
}

export async function getCaseflowSnapshot() {
  const client = await ensureConvexSeeded()
  const cookieSession = await getCaseflowSession()
  const convexSession = await client.query(api.caseflow.getSession, {})
  const session =
    cookieSession ??
    (convexSession ? { role: convexSession.role, actorId: convexSession.actorId } : null) ??
    { role: 'distributor' as const, actorId: ROLE_ACTORS.distributor }
  const state = (await client.query(api.caseflow.getSnapshot, {})) as CaseflowState

  return { session, state }
}

export async function getCaseflowProducts(): Promise<Product[]> {
  const { session, state } = await getCaseflowSnapshot()
  let skus = ghostSkus(state)

  if (session.role === 'vendor') {
    skus = skus.filter(sku => sku.publicationStatus === 'Published')
  }

  if (session.role === 'manufacturer') {
    skus = skus.filter(sku => sku.manufacturerId === session.actorId && isGhostSku(sku))
  }

  return skus.map(sku => skuToProduct(sku))
}

export async function getCaseflowOrders(): Promise<Order[]> {
  const { session, state } = await getCaseflowSnapshot()

  if (session.role === 'manufacturer') {
    const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)

    return ghostPurchaseOrders(state)
      .filter(po => po.manufacturerId === session.actorId)
      .map(po => purchaseOrderToOrder(po, retailer?.name ?? 'Vendor', retailer?.email ?? ''))
  }

  const ghostOrders = ghostVendorOrders(state)
  const orders =
    session.role === 'vendor' || session.role === 'store'
      ? ghostOrders.filter(order => order.retailerId === session.actorId)
      : ghostOrders

  return orders.map(vendorOrderToOrder)
}

export async function getCaseflowCustomers(): Promise<Customer[]> {
  const { state } = await getCaseflowSnapshot()
  const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)

  if (!retailer) return []

  const orders = ghostVendorOrders(state).filter(order => order.retailerId === retailer.id)
  const spent = orders.reduce((sum, order) => sum + order.totalCents, 0)

  return [retailerToCustomer(retailer, orders.length, spent)]
}

export async function getCaseflowVendors(): Promise<Vendor[]> {
  const { state } = await getCaseflowSnapshot()
  const manufacturer = state.companies.find(company => company.id === CASEFLOW_IDS.manufacturerGhost)

  if (!manufacturer) return []

  return [manufacturerToVendor(manufacturer, ghostSkus(state).filter(sku => sku.manufacturerId === manufacturer.id).length)]
}

export async function addSkuToCart(skuId: string) {
  const session = await getCaseflowSession()

  if (session?.role !== 'vendor') {
    return { ok: false as const, message: 'Only the vendor portal can add to the cart' }
  }

  const { state } = await getCaseflowSnapshot()
  const sku = state.skus.find(item => item.id === skuId)

  if (!sku || !isGhostSku(sku) || !isOrderable(sku)) {
    return { ok: false as const, message: 'This SKU cannot be added to the cart' }
  }

  const existing = state.cart.lines.find(line => line.skuId === skuId)
  const lines = existing
    ? state.cart.lines.map(line => (line.skuId === skuId ? { ...line, caseQuantity: line.caseQuantity + 1 } : line))
    : [...state.cart.lines, { skuId, caseQuantity: 1 }]

  const client = getConvexClient()
  await client.mutation(api.caseflow.replaceCartLines, { lines })
  revalidatePortals()

  return { ok: true as const }
}

export async function updateCartQuantity(skuId: string, caseQuantity: number) {
  const { state } = await getCaseflowSnapshot()
  const lines =
    caseQuantity <= 0
      ? state.cart.lines.filter(line => line.skuId !== skuId)
      : state.cart.lines.map(line =>
          line.skuId === skuId ? { ...line, caseQuantity: Math.floor(caseQuantity) } : line
        )

  const client = getConvexClient()
  await client.mutation(api.caseflow.replaceCartLines, { lines })
  revalidatePortals()
}

export async function removeCartLine(skuId: string) {
  const { state } = await getCaseflowSnapshot()
  const client = getConvexClient()

  await client.mutation(api.caseflow.replaceCartLines, {
    lines: state.cart.lines.filter(line => line.skuId !== skuId)
  })
  revalidatePortals()
}

export async function placeVendorOrder(paymentMethod: string, deliveryLocationId: string) {
  const session = await getCaseflowSession()

  if (session?.role !== 'vendor') {
    return { ok: false as const, message: 'Only the vendor portal can place an order' }
  }

  const { state } = await getCaseflowSnapshot()
  const retailer = state.companies.find(company => company.id === session.actorId)

  if (!retailer) {
    return { ok: false as const, message: 'Retailer account was not found' }
  }

  const nextNumber = String(5400 + state.orders.length + 1)

  const result = placeOrder({
    orderId: `order_${nextNumber}`,
    orderNumber: nextNumber,
    retailer,
    deliveryLocationId,
    paymentMethod,
    createdAt: new Date().toISOString(),
    lines: state.cart.lines,
    skus: state.skus,
    checkout: state.checkout
  })

  if (!result.ok) {
    return { ok: false as const, message: result.message }
  }

  const client = getConvexClient()

  await client.mutation(api.caseflow.persistPlacedOrder, {
    order: result.order,
    purchaseOrders: result.purchaseOrders,
    tracking: {
      id: `track_${result.order.id}_placed`,
      vendorOrderId: result.order.id,
      purchaseOrderId: result.purchaseOrders[0]?.id ?? null,
      status: 'Placed',
      label: `Vendor order ${result.order.orderNumber} placed (sample data)`,
      at: result.order.createdAt,
      sample: true
    }
  })
  revalidatePortals()

  return { ok: true as const, orderNumber: result.order.orderNumber, orderId: result.order.id }
}

export async function updateShippingStatus(vendorOrderId: string, status: ShippingStatus) {
  const session = await getCaseflowSession()

  if (session?.role !== 'manufacturer' && session?.role !== 'distributor') {
    return { ok: false as const, message: 'This role cannot update shipping' }
  }

  const client = await ensureConvexSeeded()
  const result = await client.mutation(api.caseflow.updateShipping, {
    vendorOrderId,
    status,
    actorRole: session.role,
    actorId: session.actorId
  })

  if (!result.ok) {
    return { ok: false as const, message: 'Order was not found' }
  }

  revalidatePortals()

  return { ok: true as const }
}
