import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { VENDOR_COMPANY_EMAIL, VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'
import type { CaseflowState } from '@/types/caseflow'

const globalStore = globalThis as typeof globalThis & { __caseflowState?: CaseflowState }

function syncVendorIdentity(state: CaseflowState) {
  const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)

  if (retailer && retailer.name !== VENDOR_COMPANY_NAME) {
    retailer.name = VENDOR_COMPANY_NAME
    retailer.email = VENDOR_COMPANY_EMAIL
  }

  const location = state.locations.find(item => item.id === CASEFLOW_IDS.locationRetailer)

  if (location && location.name !== `${VENDOR_COMPANY_NAME} delivery`) {
    location.name = `${VENDOR_COMPANY_NAME} delivery`
  }

  for (const order of state.orders) {
    if (order.retailerId === CASEFLOW_IDS.retailer) {
      order.retailerName = VENDOR_COMPANY_NAME
      order.retailerEmail = VENDOR_COMPANY_EMAIL
    }
  }
}

function current(): CaseflowState {
  if (!globalStore.__caseflowState) {
    globalStore.__caseflowState = createCaseflowSeed()
  }

  syncVendorIdentity(globalStore.__caseflowState)

  return globalStore.__caseflowState
}

export function getCaseflowState(): CaseflowState {
  return structuredClone(current())
}

export function resetCaseflowState(): CaseflowState {
  globalStore.__caseflowState = createCaseflowSeed()

  return getCaseflowState()
}

export function updateCaseflowState(updater: (state: CaseflowState) => void): CaseflowState {
  updater(current())

  return getCaseflowState()
}
