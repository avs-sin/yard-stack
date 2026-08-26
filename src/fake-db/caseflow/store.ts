import { createCaseflowSeed, createCaseflowSeedFulfillment } from '@/fake-db/caseflow/seed'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import {
  DISTRIBUTOR_COMPANY_EMAIL,
  DISTRIBUTOR_COMPANY_NAME,
  VENDOR_COMPANY_EMAIL,
  VENDOR_COMPANY_NAME
} from '@/lib/caseflow-brand'
import type { CaseflowState } from '@/types/caseflow'

const globalStore = globalThis as typeof globalThis & { __caseflowState?: CaseflowState }

function syncCompanyIdentities(state: CaseflowState) {
  const retailer = state.companies.find(company => company.id === CASEFLOW_IDS.retailer)

  if (retailer && retailer.name !== VENDOR_COMPANY_NAME) {
    retailer.name = VENDOR_COMPANY_NAME
    retailer.email = VENDOR_COMPANY_EMAIL
  }

  const retailerLocation = state.locations.find(item => item.id === CASEFLOW_IDS.locationRetailer)

  if (retailerLocation && retailerLocation.name !== `${VENDOR_COMPANY_NAME} delivery`) {
    retailerLocation.name = `${VENDOR_COMPANY_NAME} delivery`
  }

  const distributor = state.companies.find(company => company.id === CASEFLOW_IDS.distributor)

  if (distributor && distributor.name !== DISTRIBUTOR_COMPANY_NAME) {
    distributor.name = DISTRIBUTOR_COMPANY_NAME
    distributor.email = DISTRIBUTOR_COMPANY_EMAIL
  }

  const distributorLocation = state.locations.find(item => item.id === CASEFLOW_IDS.locationDistributor)

  if (distributorLocation && distributorLocation.name !== `${DISTRIBUTOR_COMPANY_NAME} warehouse`) {
    distributorLocation.name = `${DISTRIBUTOR_COMPANY_NAME} warehouse`
  }

  for (const order of state.orders) {
    if (order.retailerId === CASEFLOW_IDS.retailer) {
      order.retailerName = VENDOR_COMPANY_NAME
      order.retailerEmail = VENDOR_COMPANY_EMAIL
    }
  }
}

function ensureSeededFulfillment(state: CaseflowState) {
  const seeded = createCaseflowSeedFulfillment()

  for (const order of seeded.orders) {
    if (!state.orders.some(item => item.id === order.id)) {
      state.orders.push(structuredClone(order))
    }
  }

  for (const purchaseOrder of seeded.purchaseOrders) {
    if (!state.purchaseOrders.some(item => item.id === purchaseOrder.id)) {
      state.purchaseOrders.push(structuredClone(purchaseOrder))
    }
  }

  for (const event of seeded.tracking) {
    if (!state.tracking.some(item => item.id === event.id)) {
      state.tracking.push(structuredClone(event))
    }
  }
}

function current(): CaseflowState {
  if (!globalStore.__caseflowState) {
    globalStore.__caseflowState = createCaseflowSeed()
  }

  ensureSeededFulfillment(globalStore.__caseflowState)
  syncCompanyIdentities(globalStore.__caseflowState)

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
