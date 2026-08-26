import type { CaseflowState, PurchaseOrder, VendorOrder } from '@/types/caseflow'

export function findVendorOrder(state: CaseflowState, id: string): VendorOrder | undefined {
  return state.orders.find(order => order.id === id || order.orderNumber === id)
}

export function findPurchaseOrder(state: CaseflowState, id: string): PurchaseOrder | undefined {
  return state.purchaseOrders.find(po => po.id === id || po.poNumber === id)
}
