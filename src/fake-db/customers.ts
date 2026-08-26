import { retailerToCustomer } from '@/fake-db/caseflow/adapters'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import type { Customer } from '@/types/customer'

const state = createCaseflowSeed()
const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)

const spent = state.orders
  .filter(order => order.retailerId === retailer?.id)
  .reduce((sum, order) => sum + order.totalCents, 0)

export const customers: Customer[] = retailer
  ? [retailerToCustomer(retailer, state.orders.filter(order => order.retailerId === retailer.id).length, spent)]
  : []
