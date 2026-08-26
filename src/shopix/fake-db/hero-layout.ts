export interface HeroProduct {
  id: string
  title: string
  description: string
  buttonText: string
  buttonLink: string
  mainImage: string
  variantImages: string[]
  mainImages?: string[]
  bgClass: string
  imgClass: string
}

export interface HeroProductVariant {
  image: string
  price?: number
  discount?: number
}

export interface HeroProduct02 {
  id: string
  title: string
  description: string
  buttonText: string
  buttonLink: string
  variants: HeroProductVariant[]
  bgClass: string
  imgClass: string
}

export const db: HeroProduct[] = [
  {
    id: 'hero-1',
    title: 'Tropical Mango 8.4 oz cases',
    description: 'Ghost Energy from Next Wave Beverage. Authentic flavors, zero sugars, Union City warehouse.',
    buttonText: 'Order cases',
    buttonLink: '/store/product/sku_tropical_mango',
    mainImage: '/images/ecommerce-products/tropical-mango.webp',
    variantImages: [
      '/images/ecommerce-products/tropical-mango.webp',
      '/images/ecommerce-products/orange-cream.webp',
      '/images/ecommerce-products/welchs-grape.webp'
    ],
    bgClass: 'bg-linear-to-t from-[#C5DFDF] to-[#E4F0F0]',
    imgClass:
      'xl:max-w-70 max-lg:h-60 max-lg:w-60 max-sm:h-50 max-sm:w-50 lg:mt-10 xl:max-h-87.75 max-sm:mb-35 max-sm:mt-10 max-lg:mb-40'
  },
  {
    id: 'hero-2',
    title: 'Orange Cream 24-pack',
    description: 'Fresh orange and vanilla. Weekend cooler staple for Tuscan Cove.',
    buttonText: 'Shop flavor',
    buttonLink: '/store/product/sku_orange_cream',
    mainImage: '/images/ecommerce-products/orange-cream.webp',
    variantImages: [
      '/images/ecommerce-products/orange-cream.webp',
      '/images/ecommerce-products/tropical-mango.webp',
      '/images/ecommerce-products/strawberry-watermelon.webp'
    ],
    mainImages: [
      '/images/ecommerce-products/orange-cream.webp',
      '/images/ecommerce-products/tropical-mango.webp',
      '/images/ecommerce-products/strawberry-watermelon.webp'
    ],
    bgClass: 'bg-linear-to-t from-[#FFFAE9] to-[#FFFEFA] from-[11.2%] to-[105%]',
    imgClass:
      'xl:max-w-100 xl:mt-[25%] lg:max-xl:mt-[20%] max-lg:h-90 max-lg:w-95 max-lg:object-contain max-sm:mb-15 max-lg:mb-10 lg:ml-[-20%]'
  },
  {
    id: 'hero-3',
    title: 'Welch’s Grape singles',
    description: 'Published Ghost singles priced by the case from Next Wave Beverage.',
    buttonText: 'Shop singles',
    buttonLink: '/store/product/sku_welch_grape',
    mainImage: '/images/ecommerce-products/welchs-grape.webp',
    variantImages: [
      '/images/ecommerce-products/welchs-grape.webp',
      '/images/ecommerce-products/original-grape-og.webp',
      '/images/ecommerce-products/tropical-mango.webp'
    ],
    bgClass: 'bg-gradient-to-tr from-[#E8EDFF] to-[#F9FAFF] from-[20.69%] to-[100%]',
    imgClass:
      'xl:max-w-94 lg:max-xl:mt-10 xl:-mb-25 max-lg:max-h-90 max-lg:max-w-90 max-lg:mb-20 max-lg:-mt-10 max-sm:max-h-75'
  }
]

export const heroLayout02: HeroProduct02 = {
  id: 'hero-layout-02',
  title: 'Ghost Energy case quotes',
  description: '8.4 oz RTD cases from Next Wave Beverage. No card charge on this storefront.',
  buttonText: 'Shop Ghost',
  buttonLink: '/store/shop',
  variants: [
    { image: '/images/ecommerce-products/tropical-mango.webp', price: 52.8 },
    { image: '/images/ecommerce-products/orange-cream.webp', price: 52.8 },
    { image: '/images/ecommerce-products/welchs-grape.webp', price: 26.4 },
    { image: '/images/ecommerce-products/original-grape-og.webp', price: 52.8 },
    { image: '/images/ecommerce-products/strawberry-watermelon.webp', price: 52.8 }
  ],
  bgClass: 'bg-gradient-to-t from-[#f6f1d6] to-[#f9f9f7]',
  imgClass: 'xl:max-w-91 sm:max-lg:max-h-80 sm:max-lg:max-w-80 lg:max-xl:mt-10 xl:max-h-92.5'
}
