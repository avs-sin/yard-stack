import type { Company, PurchaseOrder, VendorOrder } from '@/types/caseflow'

export function purchaseOrderAsVendorOrder(po: PurchaseOrder, retailer?: Company): VendorOrder {
  return {
    id: po.vendorOrderId,
    orderNumber: po.poNumber,
    retailerId: retailer?.id ?? '',
    retailerName: retailer?.name ?? 'Vendor',
    retailerEmail: retailer?.email ?? '',
    deliveryLocationId: po.deliveryLocationId,
    createdAt: po.createdAt,
    paymentStatus: 'Pending',
    shippingStatus: po.shippingStatus,
    paymentMethod: '',
    subtotalCents: po.manufacturerTotalCents ?? 0,
    shippingCents: 0,
    taxCents: 0,
    totalCents: po.manufacturerTotalCents ?? 0,
    lines: po.lines,
    purchaseOrderIds: [po.id]
  }
}
