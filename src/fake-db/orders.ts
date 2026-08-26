import { getCaseflowListOrders } from '@/fake-db/caseflow/dashboard-fixtures'
import type { Order } from '@/types/order'

/** Portal order lists use Caseflow restaurant fixtures, not the CommerceO demo dump. */
export const orders: Order[] = getCaseflowListOrders()
