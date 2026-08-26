import type { Category } from '@/shopix/types/product'

export const db: Category[] = [
  {
    name: 'Energy Drinks',
    image: '/images/ecommerce-products/tropical-mango.webp',
    href: '/store/shop?category=Energy+Drinks'
  },
  {
    name: 'Cocktail Mixers',
    image: '/images/ecommerce-products/lava-spicy-jalapeno-margarita.webp',
    href: '/store/shop?category=Cocktail+Mixers'
  },
  {
    name: 'Cocktail Syrups',
    image: '/images/ecommerce-products/lava-simple-syrup.webp',
    href: '/store/shop?category=Cocktail+Syrups'
  },
  {
    name: 'Non-Alcoholic Spirits',
    image: '/images/ecommerce-products/seven-giants-blanco.webp',
    href: '/store/shop?category=Non-Alcoholic+Spirits'
  }
]
