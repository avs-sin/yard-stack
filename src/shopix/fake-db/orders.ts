// Type Imports
import type { Order } from '@/shopix/types/order'

/**
 * Demo trade quotes. Snapshots stay independent of the live catalog so a later
 * SKU edit does not rewrite history.
 */
export const db: Order[] = [
  {
    id: 'order-1',
    orderId: 'NW-5434',
    status: 'in-progress',
    date: '11 August 2026',
    title: 'Welch’s Grape',
    description: 'Ghost Energy 8.4 oz Welch’s Grape singles quoted for Tuscan Cove.',
    image: '/images/ecommerce-products/welchs-grape.webp',
    price: 26.4,
    originalPrice: 26.4,
    href: '/store/product/sku_welch_grape'
  },
  {
    id: 'order-2',
    orderId: 'NW-5435',
    status: 'delivered',
    date: '28 July 2026',
    title: 'Tropical Mango',
    description: 'Ghost Energy 8.4 oz Tropical Mango 24-pack cases delivered to Union City pickup.',
    image: '/images/ecommerce-products/tropical-mango.webp',
    price: 52.8,
    originalPrice: 52.8,
    href: '/store/product/sku_tropical_mango'
  },
  {
    id: 'order-3',
    orderId: 'NW-5436',
    status: 'cancelled',
    date: '4 August 2026',
    title: 'Original Grape OG',
    description: 'Quote cancelled after Original Grape OG went out of stock.',
    image: '/images/ecommerce-products/original-grape-og.webp',
    price: 52.8,
    originalPrice: 52.8,
    href: '/store/product/sku_original_grape'
  }
]
