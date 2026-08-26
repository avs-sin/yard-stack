export type CaseflowRole = 'distributor' | 'vendor' | 'manufacturer' | 'store'

export type CompanyKind = 'distributor' | 'retailer' | 'manufacturer'

export type SkuPublicationStatus = 'Scheduled' | 'Published' | 'Inactive'

export type SkuStockStatus = 'In Stock' | 'Out of Stock'

export type ShippingStatus = 'Pending' | 'Dispatched' | 'Out for Delivery' | 'Delivered' | 'Cancelled'

export type PaymentStatus = 'Pending' | 'Paid' | 'Failed' | 'Cancelled'

export type Company = {
  id: string
  kind: CompanyKind
  name: string
  email: string
}

export type Location = {
  id: string
  companyId: string
  name: string
  addressLine: string
  city: string
  state: string
  postalCode: string
  country: string
}

export type Sku = {
  id: string
  productName: string
  sku: string
  barcode: string | null
  description: string | null
  brand: string
  productType: string
  manufacturerId: string
  manufacturerName: string
  category: string
  collection: string | null
  packConfiguration: string
  unitSize: string
  casePriceCents: number
  discountedCasePriceCents: number | null
  chargeTax: boolean
  availableQuantity: number | null
  stockStatus: SkuStockStatus
  publicationStatus: SkuPublicationStatus
  image: string | null
  tags: string[]
  dataQualityNote?: string
}

export type CartLine = {
  skuId: string
  caseQuantity: number
}

export type Cart = {
  id: string
  retailerId: string
  lines: CartLine[]
}

export type OrderLineSnapshot = {
  skuId: string
  sku: string
  productName: string
  packConfiguration: string
  unitSize: string
  casePriceCents: number
  caseQuantity: number
  lineTotalCents: number
  manufacturerId: string
  manufacturerName: string
}

export type VendorOrder = {
  id: string
  orderNumber: string
  retailerId: string
  retailerName: string
  retailerEmail: string
  deliveryLocationId: string
  createdAt: string
  paymentStatus: PaymentStatus
  shippingStatus: ShippingStatus
  paymentMethod: string
  subtotalCents: number
  shippingCents: number
  taxCents: number
  totalCents: number
  lines: OrderLineSnapshot[]
  purchaseOrderIds: string[]
}

export type PurchaseOrder = {
  id: string
  poNumber: string
  vendorOrderId: string
  vendorOrderNumber: string
  manufacturerId: string
  manufacturerName: string
  deliveryLocationId: string
  createdAt: string
  shippingStatus: ShippingStatus
  manufacturerTotalCents: number | null
  lines: OrderLineSnapshot[]
}

export type TrackingEvent = {
  id: string
  vendorOrderId: string
  purchaseOrderId: string | null
  status: ShippingStatus | 'Placed'
  label: string
  at: string
  sample: true
}

export type CheckoutConfig = {
  shippingCents: number
  taxRateBps: number
}

export type CaseflowSession = {
  role: CaseflowRole
  actorId: string
}

export type CaseflowState = {
  companies: Company[]
  locations: Location[]
  skus: Sku[]
  cart: Cart
  orders: VendorOrder[]
  purchaseOrders: PurchaseOrder[]
  tracking: TrackingEvent[]
  checkout: CheckoutConfig
}
