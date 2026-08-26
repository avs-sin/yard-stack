import { CASEFLOW_IDS, DEMO_IN_STOCK_QTY } from '@/fake-db/caseflow/ids'
import { CASEFLOW_SKU_IMAGES } from '@/fake-db/caseflow/sku-images'
import { VENDOR_COMPANY_EMAIL, VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'
import type { CaseflowState, Sku } from '@/types/caseflow'

const brand = 'GHOST Energy'
const productType = 'RTD energy drink'
const unitSize = '8.4 oz'
const category = 'Energy Drinks'
const manufacturerName = 'GHOST Energy'

function sku(partial: Omit<Sku, 'brand' | 'productType' | 'manufacturerId' | 'manufacturerName' | 'category' | 'unitSize' | 'barcode' | 'description' | 'collection' | 'discountedCasePriceCents' | 'chargeTax' | 'image' | 'tags'> & Partial<Sku>): Sku {
  return {
    brand,
    productType,
    manufacturerId: CASEFLOW_IDS.manufacturerGhost,
    manufacturerName,
    category,
    unitSize,
    barcode: null,
    description: null,
    collection: null,
    discountedCasePriceCents: null,
    chargeTax: false,
    image: CASEFLOW_SKU_IMAGES[partial.id] ?? null,
    tags: [],
    ...partial
  }
}

export function createCaseflowSeed(): CaseflowState {
  return {
    companies: [
      {
        id: CASEFLOW_IDS.distributor,
        kind: 'distributor',
        name: 'Caseflow Distributor',
        email: 'distributor@caseflow.local'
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
        email: 'supply@ghostenergy.local'
      }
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
        name: 'Distributor warehouse',
        addressLine: '800 Warehouse Way',
        city: 'Union City',
        state: 'CA',
        postalCode: '94587',
        country: 'US'
      },
      {
        id: CASEFLOW_IDS.locationGhost,
        companyId: CASEFLOW_IDS.manufacturerGhost,
        name: 'GHOST ship-from',
        addressLine: 'Not provided',
        city: 'Not provided',
        state: 'CA',
        postalCode: 'Not provided',
        country: 'US'
      }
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
      })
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
    orders: [
      {
        id: CASEFLOW_IDS.order,
        orderNumber: CASEFLOW_IDS.orderNumber,
        retailerId: CASEFLOW_IDS.retailer,
        retailerName: VENDOR_COMPANY_NAME,
        retailerEmail: VENDOR_COMPANY_EMAIL,
        deliveryLocationId: CASEFLOW_IDS.locationRetailer,
        createdAt: '2026-08-20T15:30:00.000Z',
        paymentStatus: 'Paid',
        shippingStatus: 'Pending',
        paymentMethod: 'Sample card (fixture)',
        subtotalCents: 10560,
        shippingCents: 0,
        taxCents: 0,
        totalCents: 10560,
        purchaseOrderIds: [CASEFLOW_IDS.purchaseOrder],
        lines: [
          {
            skuId: CASEFLOW_IDS.skuTropicalMango,
            sku: 'FG-RTD-ENGY-TM8.4-24PK',
            productName: 'Tropical Mango',
            packConfiguration: '24-pack',
            unitSize: '8.4 oz',
            casePriceCents: 5280,
            caseQuantity: 2,
            lineTotalCents: 10560,
            manufacturerId: CASEFLOW_IDS.manufacturerGhost,
            manufacturerName
          }
        ]
      }
    ],
    purchaseOrders: [
      {
        id: CASEFLOW_IDS.purchaseOrder,
        poNumber: CASEFLOW_IDS.purchaseOrderNumber,
        vendorOrderId: CASEFLOW_IDS.order,
        vendorOrderNumber: CASEFLOW_IDS.orderNumber,
        manufacturerId: CASEFLOW_IDS.manufacturerGhost,
        manufacturerName,
        deliveryLocationId: CASEFLOW_IDS.locationRetailer,
        createdAt: '2026-08-20T15:30:00.000Z',
        shippingStatus: 'Pending',
        manufacturerTotalCents: 10560,
        lines: [
          {
            skuId: CASEFLOW_IDS.skuTropicalMango,
            sku: 'FG-RTD-ENGY-TM8.4-24PK',
            productName: 'Tropical Mango',
            packConfiguration: '24-pack',
            unitSize: '8.4 oz',
            casePriceCents: 5280,
            caseQuantity: 2,
            lineTotalCents: 10560,
            manufacturerId: CASEFLOW_IDS.manufacturerGhost,
            manufacturerName
          }
        ]
      }
    ],
    tracking: [
      {
        id: 'track_5434_placed',
        vendorOrderId: CASEFLOW_IDS.order,
        purchaseOrderId: CASEFLOW_IDS.purchaseOrder,
        status: 'Placed',
        label: 'Vendor order 5434 placed (sample data)',
        at: '2026-08-20T15:30:00.000Z',
        sample: true
      },
      {
        id: 'track_5434_pending',
        vendorOrderId: CASEFLOW_IDS.order,
        purchaseOrderId: CASEFLOW_IDS.purchaseOrder,
        status: 'Pending',
        label: 'Purchase order 5434-GHOST is pending shipment (sample data)',
        at: '2026-08-20T15:35:00.000Z',
        sample: true
      }
    ]
  }
}
