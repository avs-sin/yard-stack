import { formatCents } from '@/domain/money'
import { skuImageFilename } from '@/fake-db/caseflow/sku-images'
import type { Customer } from '@/types/customer'
import type { Order } from '@/types/order'
import type { Product } from '@/types/product'
import type { Vendor } from '@/types/vendor'
import type { Company, PurchaseOrder, Sku, SkuPublicationStatus, VendorOrder } from '@/types/caseflow'

const publicationToProductStatus: Record<SkuPublicationStatus, Product['status']> = {
  Scheduled: 'Scheduled',
  Published: 'Published',
  Inactive: 'Inactive'
}

export function skuToProduct(sku: Sku, index: number): Product {
  return {
    id: index + 1,
    product_name: sku.productName,
    category: sku.category as Product['category'],
    stock: sku.stockStatus === 'In Stock' ? 'In_Stock' : 'Out_of_Stock',
    sku: sku.sku,
    price: formatCents(sku.discountedCasePriceCents ?? sku.casePriceCents),
    qty: sku.availableQuantity ?? 0,
    status: publicationToProductStatus[sku.publicationStatus],
    image: skuImageFilename(sku.id, sku.image),
    product_brand: `${sku.brand} · ${sku.packConfiguration}`,
    description: sku.description
  }
}

export function vendorOrderToOrder(order: VendorOrder): Order {
  const created = new Date(order.createdAt)
  const method = order.paymentMethod.toLowerCase().includes('paypal') ? 'paypal' : 'mastercard'

  return {
    id: Number(order.orderNumber.replace(/\D/g, '')) || 5434,
    order: order.orderNumber,
    customer: order.retailerName,
    email: order.retailerEmail,
    avatar: '1.webp',
    payment: order.paymentStatus,
    status: order.shippingStatus,
    spent: formatCents(order.totalCents),
    method,
    date: `${created.getMonth() + 1}/${created.getDate()}/${created.getFullYear()}`,
    time: created.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    method_number: 0
  }
}

export function purchaseOrderToOrder(po: PurchaseOrder, retailerName: string, retailerEmail: string): Order {
  const created = new Date(po.createdAt)

  return {
    id: Number(po.vendorOrderNumber.replace(/\D/g, '')) || 5434,
    order: po.poNumber,
    customer: retailerName,
    email: retailerEmail,
    avatar: '1.webp',
    payment: 'Pending',
    status: po.shippingStatus,
    spent: formatCents(po.manufacturerTotalCents ?? 0),
    method: 'mastercard',
    date: `${created.getMonth() + 1}/${created.getDate()}/${created.getFullYear()}`,
    time: created.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    method_number: 0
  }
}

export function retailerToCustomer(company: Company, orderCount: number, totalSpentCents: number): Customer {
  return {
    id: 1,
    customer: company.name,
    customer_id: 1001,
    email: company.email,
    country: 'United States',
    country_code: 'US',
    order: orderCount,
    total_spent: formatCents(totalSpentCents),
    image: '/images/avatars/1.webp'
  }
}

export function manufacturerToVendor(company: Company, productCount: number): Vendor {
  return {
    id: 1,
    vendor_name: company.name,
    vendor_category: 'Energy Drinks',
    email: company.email,
    phone: 'Not provided',
    location: 'Not provided',
    products: String(productCount),
    rating: 'Not provided',
    status: 'Active',
    join_date: '08/20/2026',
    total_sales: 'Not provided',
    logo_id: 1
  }
}

export function formatLocation(location: {
  addressLine: string
  city: string
  state: string
  postalCode: string
  country: string
}): string {
  return `${location.addressLine}\n${location.city}, ${location.state} ${location.postalCode}\n${location.country}`
}
