// Type Imports
import type { Product, Category, Brand } from '@/shopix/types/product'

// Component Imports
import HomeHero from '@/shopix/views/pages/home/home-hero'
import HomeCategories from '@/shopix/views/pages/home/home-categories'
import HomeDeals from '@/shopix/views/pages/home/home-deals'
import HomeBrands from '@/shopix/views/pages/home/home-brands'
import HomeNewArrivals from '@/shopix/views/pages/home/home-new-arrivals'
import HomePopularProducts from '@/shopix/views/pages/home/home-popular-products'
import HomeCTA from '@/shopix/views/pages/home/home-cta'
import HomeBenefits from '@/shopix/views/pages/home/home-benefits'
import HomeCarousel from '@/shopix/views/pages/home/home-carousel'

type Props = {
  categories: Category[]
  dealsOfTheDay: Product[]
  newArrivals: Product[]
  popularProducts: Product[]
  brands: Brand[]
}

const HomeView = ({ categories, dealsOfTheDay, newArrivals, popularProducts, brands }: Props) => {
  return (
    <>
      <HomeHero />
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

export { HomeView }
