import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import type { CaseflowState, PurchaseOrder, Sku, VendorOrder } from '@/types/caseflow'

export const GHOST_MANUFACTURER_ID = CASEFLOW_IDS.manufacturerGhost

export function isGhostManufacturerId(manufacturerId: string) {
  return manufacturerId === GHOST_MANUFACTURER_ID
}

export function isGhostSku(sku: Pick<Sku, 'manufacturerId'>) {
  return isGhostManufacturerId(sku.manufacturerId)
}

export function ghostSkus(state: CaseflowState): Sku[] {
  return state.skus.filter(isGhostSku)
}

export function ghostVendorOrders(state: CaseflowState): VendorOrder[] {
  return state.orders.filter(
    order => order.lines.length > 0 && order.lines.every(line => isGhostManufacturerId(line.manufacturerId))
  )
}

export function ghostPurchaseOrders(state: CaseflowState): PurchaseOrder[] {
  return state.purchaseOrders.filter(purchaseOrder => isGhostManufacturerId(purchaseOrder.manufacturerId))
}
