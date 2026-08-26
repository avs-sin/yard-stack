// Type Imports
import type { Product, Category, Brand } from '@/shopix/types/product'
import type { HeroProduct } from '@/shopix/fake-db/hero-layout'

// Component Imports
import HomeHeroLayout01 from '@/shopix/views/pages/home/home-hero-layout-01'
import HomeCategories from '@/shopix/views/pages/home/home-categories'
import HomeDeals from '@/shopix/views/pages/home/home-deals'
import HomeBrands from '@/shopix/views/pages/home/home-brands'
import HomeNewArrivals from '@/shopix/views/pages/home/home-new-arrivals'
import HomeCarousel from '@/shopix/views/pages/home/home-carousel'
import HomeCTA from '@/shopix/views/pages/home/home-cta'
import HomePopularProducts from '@/shopix/views/pages/home/home-popular-products'
import HomeBenefits from '@/shopix/views/pages/home/home-benefits'

type Props = {
  heroLayoutProducts: HeroProduct[]
  categories: Category[]
  dealsOfTheDay: Product[]
  newArrivals: Product[]
  popularProducts: Product[]
  brands: Brand[]
}

const HeroLayout01View = ({
  heroLayoutProducts,
  categories,
  dealsOfTheDay,
  newArrivals,
  popularProducts,
  brands
}: Props) => {
  return (
    <>
      <HomeHeroLayout01 products={heroLayoutProducts} />
      <HomeCategories categories={categories} />
      <HomeDeals products={dealsOfTheDay} />
      <HomeBrands brands={brands} />
      <HomeNewArrivals products={newArrivals} />
      <HomeCTA />
      <HomePopularProducts products={popularProducts} />
      <HomeCarousel />
      <HomeBenefits />
    </>
  )
}

export { HeroLayout01View }
export default HeroLayout01View
