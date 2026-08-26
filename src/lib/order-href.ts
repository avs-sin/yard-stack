import type { CaseflowRole } from '@/types/caseflow'

export function getOrderRecordHref(role: CaseflowRole | null | undefined, order: number | string) {
  if (role === 'manufacturer') return `/manufacturer/purchase-orders/${order}`
  if (role === 'vendor') return `/vendor/orders/${order}`

  return `/distributor/orders/${order}`
}
