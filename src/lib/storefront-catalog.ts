import { isOrderable } from '@/domain/sku'
import { skuCaseImageSrc, skuImageSrc, skuStudioImageSrc } from '@/fake-db/caseflow/sku-images'
import type { Product, ProductColor, ProductReview } from '@/shopix/types/product'
import type { Sku } from '@/types/caseflow'

export const STORE_PATHS = {
  home: '/store',
  shop: '/store/shop',
  catalog: '/store/shop',
  products: '/store/shop',
  product: (id: string) => `/store/product/${id}`,
  cart: '/store/checkout',
  checkout: '/store/checkout',
  confirmed: '/store/account/orders',
  account: '/store/account',
  orders: '/store/account/orders',
  about: '/store/faq',
  contact: '/store/contact',
  faq: '/store/faq',
  signIn: '/pages/auth/login-v1',
  signUp: '/pages/auth/register-v1'
} as const

export const STOREFRONT_LAST_ORDER_KEY = 'next-wave-storefront-last-order'

export type StorefrontLastOrderItem = {
  id: string
  name: string
  color: string
  size: string
  price: number
  image: string
  quantity: number
}

export type StorefrontLastOrder = {
  orderId: string
  placedAt: string
  items: StorefrontLastOrderItem[]
}

export function casePriceDollars(sku: Sku): number {
  return (sku.discountedCasePriceCents ?? sku.casePriceCents) / 100
}

export function storefrontProductHref(sku: Sku): string {
  return STORE_PATHS.product(sku.id)
}

export function storefrontProductBadges(sku: Sku): string[] {
  const badges = [sku.brand, sku.packConfiguration]

  if (sku.publicationStatus === 'Scheduled') {
    badges.push('Coming soon')
  } else if (sku.stockStatus === 'Out of Stock') {
    badges.push('Out of Stock')
  } else {
    badges.push('In Stock')
  }

  return badges
}

const STOREFRONT_REVIEWS: ProductReview[] = []

function flavorColor(sku: Sku): ProductColor {
  const name = sku.productName.toLowerCase()

  if (name.includes('jalapeño') || name.includes('jalapeno')) return { name: 'Jalapeño', value: '#65a30d' }
  if (name.includes('watermelon')) return { name: 'Watermelon', value: '#fb7185' }
  if (name.includes('mango')) return { name: 'Tropical', value: '#f59e0b' }
  if (name.includes('orange')) return { name: 'Orange Cream', value: '#ea580c' }
  if (name.includes('strawberry')) return { name: 'Strawberry', value: '#f43f5e' }
  if (name.includes('colada')) return { name: 'Colada', value: '#fde68a' }
  if (name.includes('grape')) return { name: 'Grape', value: '#6d28d9' }
  if (name.includes('bloody')) return { name: 'Tomato', value: '#b91c1c' }
  if (name.includes('espresso')) return { name: 'Espresso', value: '#44403c' }
  if (name.includes('mojito')) return { name: 'Mint', value: '#16a34a' }
  if (name.includes('sour')) return { name: 'Citrus', value: '#eab308' }
  if (name.includes('grenadine')) return { name: 'Pomegranate', value: '#9f1239' }
  if (name.includes('agave')) return { name: 'Agave', value: '#ca8a04' }
  if (name.includes('old fashioned')) return { name: 'Bitters', value: '#7c2d12' }
  if (name.includes('blanco')) return { name: 'Blanco', value: '#f8fafc' }
  if (name.includes('reposado')) return { name: 'Reposado', value: '#d97706' }
  if (name.includes('añejo') || name.includes('anejo')) return { name: 'Añejo', value: '#92400e' }

  return { name: sku.brand, value: '#0f172a' }
}

export function skuToShopixProduct(sku: Sku): Product {
  const canImage = skuImageSrc(sku.id, sku.image)
  const caseImage = skuCaseImageSrc(sku.id)
  const studioImage = skuStudioImageSrc(sku.id)
  const image = caseImage ?? studioImage ?? canImage
  const images = [caseImage, studioImage, canImage].filter((src, index, all): src is string => {
    return Boolean(src) && all.indexOf(src) === index
  })
  const caseDollars = sku.casePriceCents / 100
  const saleDollars = (sku.discountedCasePriceCents ?? sku.casePriceCents) / 100
  const discount =
    sku.discountedCasePriceCents != null && sku.casePriceCents > 0
      ? Math.round((1 - sku.discountedCasePriceCents / sku.casePriceCents) * 100)
      : 0
  const available = isOrderable(sku)

  return {
    id: sku.id,
    brand: sku.brand,
    name: sku.productName,
    image,
    price: saleDollars,
    originalPrice: caseDollars,
    discount,
    href: STORE_PATHS.product(sku.id),
    isNew: sku.publicationStatus === 'Scheduled',
    isPopular: available,
    showDiscountBadge: discount > 0,
    rating: 0,
    reviewCount: 0,
    category: sku.category,
    description: sku.description ?? `${sku.productName} ${sku.unitSize} ${sku.packConfiguration} from ${sku.brand}.`,
    images,
    colors: [flavorColor(sku)],
    sizes: [{ label: sku.packConfiguration }],
    highlights: [
      {
        category: sku.category,
        manufacture: sku.manufacturerName,
        material: sku.unitSize,
        compatibility: sku.packConfiguration,
        features: [sku.productType, sku.stockStatus, sku.publicationStatus]
      }
    ],
    reviews: STOREFRONT_REVIEWS,
    isAvailable: available
  }
}

export function storefrontFlavorSwatch(sku: Sku): string {
  const name = sku.productName.toLowerCase()

  if (name.includes('jalapeño') || name.includes('jalapeno')) return 'bg-lime-600'
  if (name.includes('watermelon')) return 'bg-rose-400'
  if (name.includes('mango')) return 'bg-amber-500'
  if (name.includes('orange')) return 'bg-orange-400'
  if (name.includes('strawberry')) return 'bg-rose-500'
  if (name.includes('colada')) return 'bg-yellow-200'
  if (name.includes('grape')) return 'bg-violet-700'
  if (name.includes('bloody')) return 'bg-red-700'
  if (name.includes('espresso')) return 'bg-stone-700'
  if (name.includes('mojito')) return 'bg-green-600'
  if (name.includes('sour')) return 'bg-yellow-400'
  if (name.includes('grenadine')) return 'bg-rose-800'
  if (name.includes('agave')) return 'bg-amber-600'
  if (name.includes('old fashioned')) return 'bg-amber-900'
  if (name.includes('blanco')) return 'bg-slate-100'
  if (name.includes('reposado')) return 'bg-amber-500'
  if (name.includes('añejo') || name.includes('anejo')) return 'bg-amber-800'

  return 'bg-zinc-800'
}
