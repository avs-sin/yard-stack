'use server'

import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import { vendorOrderToStorefrontOrder } from '@/fake-db/caseflow/adapters'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { storefrontSkus } from '@/domain/sku'
import { ghostVendorOrders } from '@/lib/caseflow-ghost'
import type { Sku } from '@/types/caseflow'
import type { Order } from '@/shopix/types/order'

export async function getStorefrontSkus(): Promise<Sku[]> {
  const { state } = await getCaseflowSnapshot()

  return storefrontSkus(state.skus)
}

export async function getStorefrontSku(id: string): Promise<Sku | undefined> {
  const skus = await getStorefrontSkus()

  return skus.find(sku => sku.id === id)
}

export async function getStorefrontOrders(): Promise<Order[]> {
  const { state } = await getCaseflowSnapshot()

  return ghostVendorOrders(state)
    .filter(order => order.retailerId === CASEFLOW_IDS.retailer)
    .slice()
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .map(vendorOrderToStorefrontOrder)
}
