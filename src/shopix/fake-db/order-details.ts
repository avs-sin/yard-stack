// Type Imports
import type { Order, OrderStatus, OrderDetailGroup } from '@/shopix/types/order'

const customer = {
  name: 'Tuscan Cove receiving',
  email: 'orders@tuscancove.local',
  phone: 'Phone not provided',
  address: '800 Warehouse Way, Union City, CA 94587'
}

const orderSummary = { subtotal: 79.2, discount: 0, shipment: 0, grandTotal: 79.2 }

const buildDetailItem = (
  id: string,
  status: OrderStatus,
  title: string,
  description: string,
  image: string,
  price: number,
  originalPrice: number,
  orderId: string,
  date: string,
  href: string
): Order => ({
  id,
  orderId,
  status,
  date,
  title,
  description,
  image,
  price,
  originalPrice,
  href
})

export const db: OrderDetailGroup[] = [
  {
    id: 'latest',
    label: 'Latest quote',
    customer,
    orderDate: 'Aug 11, 2026',
    deliveryDate: 'Aug 15, 2026',
    orderId: 'NW-5434',
    paymentMethod: 'Net terms',
    items: [
      buildDetailItem(
        'detail-latest-1',
        'in-progress',
        'Welch’s Grape',
        'Ghost Energy 8.4 oz Welch’s Grape singles quoted for Tuscan Cove.',
        '/images/ecommerce-products/welchs-grape.webp',
        26.4,
        26.4,
        'NW-5434',
        '11 August 2026',
        '/store/product/sku_welch_grape'
      ),
      buildDetailItem(
        'detail-latest-2',
        'in-progress',
        'Tropical Mango',
        'Ghost Energy 8.4 oz Tropical Mango 24-pack case.',
        '/images/ecommerce-products/tropical-mango.webp',
        52.8,
        52.8,
        'NW-5434',
        '11 August 2026',
        '/store/product/sku_tropical_mango'
      )
    ],
    summary: orderSummary
  }
]
