import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

const orderLine = v.object({
  skuId: v.string(),
  sku: v.string(),
  productName: v.string(),
  packConfiguration: v.string(),
  unitSize: v.string(),
  casePriceCents: v.number(),
  caseQuantity: v.number(),
  lineTotalCents: v.number(),
  manufacturerId: v.string(),
  manufacturerName: v.string()
})

const cartLine = v.object({
  skuId: v.string(),
  caseQuantity: v.number()
})

export default defineSchema({
  companies: defineTable({
    legacyId: v.string(),
    kind: v.union(v.literal('distributor'), v.literal('retailer'), v.literal('manufacturer')),
    name: v.string(),
    email: v.string()
  }).index('by_legacyId', ['legacyId']),
  locations: defineTable({
    legacyId: v.string(),
    companyId: v.string(),
    name: v.string(),
    addressLine: v.string(),
    city: v.string(),
    state: v.string(),
    postalCode: v.string(),
    country: v.string()
  }).index('by_legacyId', ['legacyId']),
  skus: defineTable({
    legacyId: v.string(),
    productName: v.string(),
    sku: v.string(),
    barcode: v.union(v.string(), v.null()),
    description: v.union(v.string(), v.null()),
    brand: v.string(),
    productType: v.string(),
    manufacturerId: v.string(),
    manufacturerName: v.string(),
    category: v.string(),
    collection: v.union(v.string(), v.null()),
    packConfiguration: v.string(),
    unitSize: v.string(),
    casePriceCents: v.number(),
    discountedCasePriceCents: v.union(v.number(), v.null()),
    chargeTax: v.boolean(),
    availableQuantity: v.union(v.number(), v.null()),
    stockStatus: v.union(v.literal('In Stock'), v.literal('Out of Stock')),
    publicationStatus: v.union(v.literal('Scheduled'), v.literal('Published'), v.literal('Inactive')),
    image: v.union(v.string(), v.null()),
    tags: v.array(v.string()),
    dataQualityNote: v.optional(v.string())
  }).index('by_legacyId', ['legacyId']),
  carts: defineTable({
    legacyId: v.string(),
    retailerId: v.string(),
    lines: v.array(cartLine)
  }).index('by_legacyId', ['legacyId']),
  orders: defineTable({
    legacyId: v.string(),
    orderNumber: v.string(),
    retailerId: v.string(),
    retailerName: v.string(),
    retailerEmail: v.string(),
    deliveryLocationId: v.string(),
    createdAt: v.string(),
    paymentStatus: v.union(v.literal('Pending'), v.literal('Paid'), v.literal('Failed'), v.literal('Cancelled')),
    shippingStatus: v.union(
      v.literal('Pending'),
      v.literal('Dispatched'),
      v.literal('Out for Delivery'),
      v.literal('Delivered'),
      v.literal('Cancelled')
    ),
    paymentMethod: v.string(),
    subtotalCents: v.number(),
    shippingCents: v.number(),
    taxCents: v.number(),
    totalCents: v.number(),
    lines: v.array(orderLine),
    purchaseOrderIds: v.array(v.string())
  }).index('by_legacyId', ['legacyId']),
  purchaseOrders: defineTable({
    legacyId: v.string(),
    poNumber: v.string(),
    vendorOrderId: v.string(),
    vendorOrderNumber: v.string(),
    manufacturerId: v.string(),
    manufacturerName: v.string(),
    deliveryLocationId: v.string(),
    createdAt: v.string(),
    shippingStatus: v.union(
      v.literal('Pending'),
      v.literal('Dispatched'),
      v.literal('Out for Delivery'),
      v.literal('Delivered'),
      v.literal('Cancelled')
    ),
    manufacturerTotalCents: v.union(v.number(), v.null()),
    lines: v.array(orderLine)
  }).index('by_legacyId', ['legacyId']),
  tracking: defineTable({
    legacyId: v.string(),
    vendorOrderId: v.string(),
    purchaseOrderId: v.union(v.string(), v.null()),
    status: v.union(
      v.literal('Placed'),
      v.literal('Pending'),
      v.literal('Dispatched'),
      v.literal('Out for Delivery'),
      v.literal('Delivered'),
      v.literal('Cancelled')
    ),
    label: v.string(),
    at: v.string(),
    sample: v.literal(true)
  }).index('by_legacyId', ['legacyId']),
  checkout: defineTable({
    shippingCents: v.number(),
    taxRateBps: v.number()
  }),
  session: defineTable({
    role: v.union(v.literal('distributor'), v.literal('vendor'), v.literal('manufacturer'), v.literal('store')),
    actorId: v.string()
  }),
  meta: defineTable({
    key: v.string(),
    value: v.string()
  }).index('by_key', ['key'])
})
