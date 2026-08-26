// Component Imports
import CategoryHero from '@/shopix/views/pages/category/category-hero'
import CategoryElectronics from '@/shopix/views/pages/category/category-electronics'
import CategoryBrands from '@/shopix/views/pages/category/category-brands'
import CategoryDeals from '@/shopix/views/pages/category/category-deals'
import CategoryClothing from '@/shopix/views/pages/category/category-clothing'
import CategoryPromo from '@/shopix/views/pages/category/category-promo'
import CategorySkincare from '@/shopix/views/pages/category/category-skincare'

const CategoryView = () => {
  return (
    <div>
      <CategoryHero />
      <CategoryElectronics />
      <CategoryBrands />
      <CategoryDeals />
      <CategoryPromo />
      <CategorySkincare />
      <CategoryClothing />
    </div>
  )
}

export { CategoryView }

export default CategoryView
