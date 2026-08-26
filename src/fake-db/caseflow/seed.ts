import { createBarProgramCompanies, createBarProgramLocations, createBarProgramSkus } from '@/fake-db/caseflow/bar-program'
import { CASEFLOW_IDS, DEMO_IN_STOCK_QTY } from '@/fake-db/caseflow/ids'
import { CASEFLOW_SKU_DESCRIPTIONS } from '@/fake-db/caseflow/sku-descriptions'
import { CASEFLOW_SKU_IMAGES } from '@/fake-db/caseflow/sku-images'
import {
  DISTRIBUTOR_COMPANY_EMAIL,
  DISTRIBUTOR_COMPANY_NAME,
  MANUFACTURER_COMPANY_EMAIL,
  MANUFACTURER_COMPANY_NAME,
  VENDOR_COMPANY_EMAIL,
  VENDOR_COMPANY_NAME
} from '@/lib/caseflow-brand'
import type { CaseflowState, OrderLineSnapshot, PurchaseOrder, Sku, TrackingEvent, VendorOrder } from '@/types/caseflow'

const brand = MANUFACTURER_COMPANY_NAME
const productType = 'RTD energy drink'
const unitSize = '8.4 oz'
const category = 'Energy Drinks'
const manufacturerName = MANUFACTURER_COMPANY_NAME

function sku(partial: Omit<Sku, 'brand' | 'productType' | 'manufacturerId' | 'manufacturerName' | 'category' | 'unitSize' | 'barcode' | 'description' | 'collection' | 'discountedCasePriceCents' | 'chargeTax' | 'image' | 'tags'> & Partial<Sku>): Sku {
  return {
    brand,
    productType,
    manufacturerId: CASEFLOW_IDS.manufacturerGhost,
    manufacturerName,
    category,
    unitSize,
    barcode: null,
    description: CASEFLOW_SKU_DESCRIPTIONS[partial.id] ?? null,
    collection: null,
    discountedCasePriceCents: null,
    chargeTax: false,
    image: CASEFLOW_SKU_IMAGES[partial.id] ?? null,
    tags: [],
    ...partial
  }
}

function ghostLine(
  skuId: string,
  skuCode: string,
  productName: string,
  packConfiguration: string,
  casePriceCents: number,
  caseQuantity: number
): OrderLineSnapshot {
  return {
    skuId,
    sku: skuCode,
    productName,
    packConfiguration,
    unitSize,
    casePriceCents,
    caseQuantity,
    lineTotalCents: casePriceCents * caseQuantity,
    manufacturerId: CASEFLOW_IDS.manufacturerGhost,
    manufacturerName
  }
}

function vendorPurchasePair(input: {
  orderId: string
  orderNumber: string
  poId: string
  poNumber: string
  createdAt: string
  paymentStatus: VendorOrder['paymentStatus']
  shippingStatus: VendorOrder['shippingStatus']
  lines: OrderLineSnapshot[]
}): { order: VendorOrder; purchaseOrder: PurchaseOrder } {
  const subtotalCents = input.lines.reduce((sum, line) => sum + line.lineTotalCents, 0)

  return {
    order: {
      id: input.orderId,
      orderNumber: input.orderNumber,
      retailerId: CASEFLOW_IDS.retailer,
      retailerName: VENDOR_COMPANY_NAME,
      retailerEmail: VENDOR_COMPANY_EMAIL,
      deliveryLocationId: CASEFLOW_IDS.locationRetailer,
      createdAt: input.createdAt,
      paymentStatus: input.paymentStatus,
      shippingStatus: input.shippingStatus,
      paymentMethod: 'Sample card (fixture)',
      subtotalCents,
      shippingCents: 0,
      taxCents: 0,
      totalCents: subtotalCents,
      purchaseOrderIds: [input.poId],
      lines: input.lines
    },
    purchaseOrder: {
      id: input.poId,
      poNumber: input.poNumber,
      vendorOrderId: input.orderId,
      vendorOrderNumber: input.orderNumber,
      manufacturerId: CASEFLOW_IDS.manufacturerGhost,
      manufacturerName,
      deliveryLocationId: CASEFLOW_IDS.locationRetailer,
      createdAt: input.createdAt,
      shippingStatus: input.shippingStatus,
      manufacturerTotalCents: subtotalCents,
      lines: input.lines
    }
  }
}

function restaurantTracking(input: {
  orderNumber: string
  orderId: string
  poId: string
  poNumber: string
  placedAt: string
  shippingStatus: VendorOrder['shippingStatus']
  statusAt: string
}): TrackingEvent[] {
  const placed: TrackingEvent = {
    id: `track_${input.orderNumber}_placed`,
    vendorOrderId: input.orderId,
    purchaseOrderId: input.poId,
    status: 'Placed',
    label: `Tuscan Cove order ${input.orderNumber} placed with Next Wave Beverage (sample data)`,
    at: input.placedAt,
    sample: true
  }

  if (input.shippingStatus === 'Pending') {
    return [
      placed,
      {
        id: `track_${input.orderNumber}_pending`,
        vendorOrderId: input.orderId,
        purchaseOrderId: input.poId,
        status: 'Pending',
        label: `Purchase order ${input.poNumber} is pending shipment from Next Wave Beverage (sample data)`,
        at: input.statusAt,
        sample: true
      }
    ]
  }

  return [
    placed,
    {
      id: `track_${input.orderNumber}_${input.shippingStatus.toLowerCase().replace(/\s+/g, '_')}`,
      vendorOrderId: input.orderId,
      purchaseOrderId: input.poId,
      status: input.shippingStatus,
      label: `Purchase order ${input.poNumber} ${input.shippingStatus.toLowerCase()} for Tuscan Cove (sample data)`,
      at: input.statusAt,
      sample: true
    }
  ]
}

/** Restaurant-scale Tuscan Cove purchases from Next Wave Beverage. July + August 2026 only. */
export function createCaseflowSeedFulfillment(): {
  orders: VendorOrder[]
  purchaseOrders: PurchaseOrder[]
  tracking: TrackingEvent[]
} {
  const tropicalMango = (qty: number) =>
    ghostLine(CASEFLOW_IDS.skuTropicalMango, 'FG-RTD-ENGY-TM8.4-24PK', 'Tropical Mango', '24-pack', 5280, qty)
  const orangeCream = (qty: number) =>
    ghostLine(CASEFLOW_IDS.skuOrangeCream, 'FG-RTD-ENGY-OC8.4-24PK', 'Orange Cream', '24-pack', 5280, qty)
  const welchGrape = (qty: number) =>
    ghostLine(CASEFLOW_IDS.skuWelchGrape, 'FG-RTD-ENGY-WG8.4', 'Welch’s Grape', 'Single', 2640, qty)

  const julyRestock = vendorPurchasePair({
    orderId: CASEFLOW_IDS.order5431,
    orderNumber: CASEFLOW_IDS.orderNumber5431,
    poId: CASEFLOW_IDS.purchaseOrder5431,
    poNumber: CASEFLOW_IDS.purchaseOrderNumber5431,
    createdAt: '2026-07-08T17:15:00.000Z',
    paymentStatus: 'Paid',
    shippingStatus: 'Delivered',
    lines: [welchGrape(2)]
  })

  const julyService = vendorPurchasePair({
    orderId: CASEFLOW_IDS.order5432,
    orderNumber: CASEFLOW_IDS.orderNumber5432,
    poId: CASEFLOW_IDS.purchaseOrder5432,
    poNumber: CASEFLOW_IDS.purchaseOrderNumber5432,
    createdAt: '2026-07-16T18:40:00.000Z',
    paymentStatus: 'Paid',
    shippingStatus: 'Delivered',
    lines: [tropicalMango(1)]
  })

  const julyWeekend = vendorPurchasePair({
    orderId: CASEFLOW_IDS.order5433,
    orderNumber: CASEFLOW_IDS.orderNumber5433,
    poId: CASEFLOW_IDS.purchaseOrder5433,
    poNumber: CASEFLOW_IDS.purchaseOrderNumber5433,
    createdAt: '2026-07-28T16:20:00.000Z',
    paymentStatus: 'Paid',
    shippingStatus: 'Delivered',
    lines: [orangeCream(2), welchGrape(1)]
  })

  const augustWeekly = vendorPurchasePair({
    orderId: CASEFLOW_IDS.order5435,
    orderNumber: CASEFLOW_IDS.orderNumber5435,
    poId: CASEFLOW_IDS.purchaseOrder5435,
    poNumber: CASEFLOW_IDS.purchaseOrderNumber5435,
    createdAt: '2026-08-07T17:05:00.000Z',
    paymentStatus: 'Paid',
    shippingStatus: 'Delivered',
    lines: [orangeCream(2)]
  })

  const augustAddon = vendorPurchasePair({
    orderId: CASEFLOW_IDS.order5436,
    orderNumber: CASEFLOW_IDS.orderNumber5436,
    poId: CASEFLOW_IDS.purchaseOrder5436,
    poNumber: CASEFLOW_IDS.purchaseOrderNumber5436,
    createdAt: '2026-08-14T23:45:00.000Z',
    paymentStatus: 'Paid',
    shippingStatus: 'Dispatched',
    lines: [tropicalMango(1), orangeCream(1)]
  })

  const augustOpen = vendorPurchasePair({
    orderId: CASEFLOW_IDS.order,
    orderNumber: CASEFLOW_IDS.orderNumber,
    poId: CASEFLOW_IDS.purchaseOrder,
    poNumber: CASEFLOW_IDS.purchaseOrderNumber,
    createdAt: '2026-08-20T15:30:00.000Z',
    paymentStatus: 'Paid',
    shippingStatus: 'Pending',
    lines: [tropicalMango(2)]
  })

  const pairs = [julyRestock, julyService, julyWeekend, augustWeekly, augustAddon, augustOpen]

  return {
    orders: pairs.map(pair => pair.order),
    purchaseOrders: pairs.map(pair => pair.purchaseOrder),
    tracking: [
      ...restaurantTracking({
        orderNumber: CASEFLOW_IDS.orderNumber5431,
        orderId: CASEFLOW_IDS.order5431,
        poId: CASEFLOW_IDS.purchaseOrder5431,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber5431,
        placedAt: '2026-07-08T17:15:00.000Z',
        shippingStatus: 'Delivered',
        statusAt: '2026-07-10T18:00:00.000Z'
      }),
      ...restaurantTracking({
        orderNumber: CASEFLOW_IDS.orderNumber5432,
        orderId: CASEFLOW_IDS.order5432,
        poId: CASEFLOW_IDS.purchaseOrder5432,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber5432,
        placedAt: '2026-07-16T18:40:00.000Z',
        shippingStatus: 'Delivered',
        statusAt: '2026-07-18T17:30:00.000Z'
      }),
      ...restaurantTracking({
        orderNumber: CASEFLOW_IDS.orderNumber5433,
        orderId: CASEFLOW_IDS.order5433,
        poId: CASEFLOW_IDS.purchaseOrder5433,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber5433,
        placedAt: '2026-07-28T16:20:00.000Z',
        shippingStatus: 'Delivered',
        statusAt: '2026-07-30T16:10:00.000Z'
      }),
      ...restaurantTracking({
        orderNumber: CASEFLOW_IDS.orderNumber5435,
        orderId: CASEFLOW_IDS.order5435,
        poId: CASEFLOW_IDS.purchaseOrder5435,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber5435,
        placedAt: '2026-08-07T17:05:00.000Z',
        shippingStatus: 'Delivered',
        statusAt: '2026-08-09T15:40:00.000Z'
      }),
      ...restaurantTracking({
        orderNumber: CASEFLOW_IDS.orderNumber5436,
        orderId: CASEFLOW_IDS.order5436,
        poId: CASEFLOW_IDS.purchaseOrder5436,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber5436,
        placedAt: '2026-08-14T23:45:00.000Z',
        shippingStatus: 'Dispatched',
        statusAt: '2026-08-15T16:20:00.000Z'
      }),
      ...restaurantTracking({
        orderNumber: CASEFLOW_IDS.orderNumber,
        orderId: CASEFLOW_IDS.order,
        poId: CASEFLOW_IDS.purchaseOrder,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber,
        placedAt: '2026-08-20T15:30:00.000Z',
        shippingStatus: 'Pending',
        statusAt: '2026-08-20T15:35:00.000Z'
      })
    ]
  }
}

export function createCaseflowSeed(): CaseflowState {
  return {
    companies: [
      {
        id: CASEFLOW_IDS.distributor,
        kind: 'distributor',
        name: DISTRIBUTOR_COMPANY_NAME,
        email: DISTRIBUTOR_COMPANY_EMAIL
      },
      {
        id: CASEFLOW_IDS.retailer,
        kind: 'retailer',
        name: VENDOR_COMPANY_NAME,
        email: VENDOR_COMPANY_EMAIL
      },
      {
        id: CASEFLOW_IDS.manufacturerGhost,
        kind: 'manufacturer',
        name: manufacturerName,
        email: MANUFACTURER_COMPANY_EMAIL
      },
      ...createBarProgramCompanies()
    ],
    locations: [
      {
        id: CASEFLOW_IDS.locationRetailer,
        companyId: CASEFLOW_IDS.retailer,
        name: `${VENDOR_COMPANY_NAME} delivery`,
        addressLine: '100 Market Street',
        city: 'Oakland',
        state: 'CA',
        postalCode: '94607',
        country: 'US'
      },
      {
        id: CASEFLOW_IDS.locationDistributor,
        companyId: CASEFLOW_IDS.distributor,
        name: `${DISTRIBUTOR_COMPANY_NAME} warehouse`,
        addressLine: '800 Warehouse Way',
        city: 'Union City',
        state: 'CA',
        postalCode: '94587',
        country: 'US'
      },
      {
        id: CASEFLOW_IDS.locationGhost,
        companyId: CASEFLOW_IDS.manufacturerGhost,
        name: `${MANUFACTURER_COMPANY_NAME} ship-from`,
        addressLine: 'Not provided',
        city: 'Not provided',
        state: 'CA',
        postalCode: 'Not provided',
        country: 'US'
      },
      ...createBarProgramLocations()
    ],
    skus: [
      sku({
        id: CASEFLOW_IDS.skuWelchGrape,
        productName: 'Welch’s Grape',
        sku: 'FG-RTD-ENGY-WG8.4',
        packConfiguration: 'Single',
        casePriceCents: 2640,
        availableQuantity: DEMO_IN_STOCK_QTY,
        stockStatus: 'In Stock',
        publicationStatus: 'Published',
        dataQualityNote: 'Pack configuration is supplied as “Single” while the catalog is sold by the case. Case-pack count is not provided.'
      }),
      sku({
        id: CASEFLOW_IDS.skuTropicalMango,
        productName: 'Tropical Mango',
        sku: 'FG-RTD-ENGY-TM8.4-24PK',
        packConfiguration: '24-pack',
        casePriceCents: 5280,
        availableQuantity: DEMO_IN_STOCK_QTY,
        stockStatus: 'In Stock',
        publicationStatus: 'Published'
      }),
      sku({
        id: CASEFLOW_IDS.skuOrangeCream,
        productName: 'Orange Cream',
        sku: 'FG-RTD-ENGY-OC8.4-24PK',
        packConfiguration: '24-pack',
        casePriceCents: 5280,
        availableQuantity: DEMO_IN_STOCK_QTY,
        stockStatus: 'In Stock',
        publicationStatus: 'Published'
      }),
      sku({
        id: CASEFLOW_IDS.skuOriginalGrape,
        productName: 'Original Grape OG',
        sku: 'FG-RTD-ENGY-OG8.4-24PK',
        packConfiguration: '24-pack',
        casePriceCents: 5280,
        availableQuantity: null,
        stockStatus: 'Out of Stock',
        publicationStatus: 'Published'
      }),
      sku({
        id: CASEFLOW_IDS.skuStrawberryWatermelon,
        productName: 'Strawberry Watermelon',
        sku: 'FG-RTD-ENGY-SW8.4-24PK',
        packConfiguration: '24-pack',
        casePriceCents: 5280,
        availableQuantity: DEMO_IN_STOCK_QTY,
        stockStatus: 'In Stock',
        publicationStatus: 'Scheduled'
      }),
      sku({
        id: CASEFLOW_IDS.skuOgColada,
        productName: 'OG Colada',
        sku: 'FG-RTD-ENGY-OGC8.4-24PK',
        packConfiguration: '24-pack',
        casePriceCents: 5400,
        availableQuantity: null,
        stockStatus: 'Out of Stock',
        publicationStatus: 'Inactive'
      }),
      ...createBarProgramSkus()
    ],
    cart: {
      id: CASEFLOW_IDS.cart,
      retailerId: CASEFLOW_IDS.retailer,
      lines: [{ skuId: CASEFLOW_IDS.skuOrangeCream, caseQuantity: 1 }]
    },
    checkout: {
      shippingCents: 0,
      taxRateBps: 0
    },
    ...createCaseflowSeedFulfillment()
  }
}
