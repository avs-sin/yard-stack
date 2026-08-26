import { createCaseflowSeed, createCaseflowSeedFulfillment } from '@/fake-db/caseflow/seed'
import { CASEFLOW_IDS, SEEDED_VENDOR_ORDER_IDS } from '@/fake-db/caseflow/ids'
import {
  DISTRIBUTOR_COMPANY_EMAIL,
  DISTRIBUTOR_COMPANY_NAME,
  MANUFACTURER_COMPANY_EMAIL,
  MANUFACTURER_COMPANY_NAME,
  VENDOR_COMPANY_EMAIL,
  VENDOR_COMPANY_NAME
} from '@/lib/caseflow-brand'
import { GHOST_MANUFACTURER_ID } from '@/lib/caseflow-ghost'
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

  const manufacturer = state.companies.find(company => company.id === GHOST_MANUFACTURER_ID)

  if (manufacturer && manufacturer.name !== MANUFACTURER_COMPANY_NAME) {
    manufacturer.name = MANUFACTURER_COMPANY_NAME
    manufacturer.email = MANUFACTURER_COMPANY_EMAIL
  }

  const manufacturerLocation = state.locations.find(item => item.id === CASEFLOW_IDS.locationGhost)

  if (manufacturerLocation && manufacturerLocation.name !== `${MANUFACTURER_COMPANY_NAME} ship-from`) {
    manufacturerLocation.name = `${MANUFACTURER_COMPANY_NAME} ship-from`
  }

  for (const sku of state.skus) {
    if (sku.manufacturerId === GHOST_MANUFACTURER_ID) {
      sku.brand = MANUFACTURER_COMPANY_NAME
      sku.manufacturerName = MANUFACTURER_COMPANY_NAME
    }
  }

  for (const order of state.orders) {
    if (order.retailerId === CASEFLOW_IDS.retailer) {
      order.retailerName = VENDOR_COMPANY_NAME
      order.retailerEmail = VENDOR_COMPANY_EMAIL
    }

    for (const line of order.lines) {
      if (line.manufacturerId === GHOST_MANUFACTURER_ID) {
        line.manufacturerName = MANUFACTURER_COMPANY_NAME
      }
    }
  }

  for (const purchaseOrder of state.purchaseOrders) {
    if (purchaseOrder.manufacturerId === GHOST_MANUFACTURER_ID) {
      purchaseOrder.manufacturerName = MANUFACTURER_COMPANY_NAME

      for (const line of purchaseOrder.lines) {
        if (line.manufacturerId === GHOST_MANUFACTURER_ID) {
          line.manufacturerName = MANUFACTURER_COMPANY_NAME
        }
      }
    }
  }
}

function isHistoricalSeedOrderId(orderId: string) {
  return (SEEDED_VENDOR_ORDER_IDS as readonly string[]).includes(orderId) || /^order_543[1-6]$/.test(orderId)
}

function ensureSeededFulfillment(state: CaseflowState) {
  const seeded = createCaseflowSeedFulfillment()
  const seedOrderIds = new Set(seeded.orders.map(order => order.id))
  const seedPoIds = new Set(seeded.purchaseOrders.map(purchaseOrder => purchaseOrder.id))
  const seedTrackIds = new Set(seeded.tracking.map(event => event.id))

  const liveOrders = state.orders.filter(
    order =>
      !seedOrderIds.has(order.id) &&
      !isHistoricalSeedOrderId(order.id) &&
      order.retailerId === CASEFLOW_IDS.retailer &&
      order.id.startsWith('order_')
  )

  state.orders = [...seeded.orders.map(order => structuredClone(order)), ...liveOrders]

  const keepOrderIds = new Set(state.orders.map(order => order.id))
  const livePurchaseOrders = state.purchaseOrders.filter(
    purchaseOrder => !seedPoIds.has(purchaseOrder.id) && keepOrderIds.has(purchaseOrder.vendorOrderId)
  )
  const liveTracking = state.tracking.filter(
    event => !seedTrackIds.has(event.id) && keepOrderIds.has(event.vendorOrderId)
  )

  state.purchaseOrders = [
    ...seeded.purchaseOrders.map(purchaseOrder => structuredClone(purchaseOrder)),
    ...livePurchaseOrders
  ]
  state.tracking = [...seeded.tracking.map(event => structuredClone(event)), ...liveTracking]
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
