import ProductCategory from '@/components/shadcn-studio/blocks/product-category-04/product-category-04'
import { RiTShirt2Line, RiShoppingBasket2Line, RiFootprintLine, RiVipDiamondLine, RiTimer2Line, RiSmartphoneLine } from "@remixicon/react"

const productCards = [
  {
    icon: (
      <RiTShirt2Line className='size-9.5 shrink-0 stroke-1' />
    ),
    title: 'Clothes',
    productNumber: 458,
    productLink: '#'
  },
  {
    icon: (
      <RiShoppingBasket2Line className='size-9.5 shrink-0 stroke-1' />
    ),
    title: 'Ladies Bag',
    productNumber: 144,
    productLink: '#'
  },
  {
    icon: (
      <RiFootprintLine className='size-9.5 shrink-0 stroke-1' />
    ),
    title: 'Shoes',
    productNumber: 528,
    productLink: '#'
  },
  {
    icon: (
      <RiVipDiamondLine className='size-9.5 shrink-0 stroke-1' />
    ),
    title: 'Ornaments',
    productNumber: 759,
    productLink: '#'
  },
  {
    icon: (
      <RiTimer2Line className='size-9.5 shrink-0 stroke-1' />
    ),
    title: 'Watches',
    productNumber: 136,
    productLink: '#'
  },
  {
    icon: (
      <RiSmartphoneLine className='size-9.5 shrink-0 stroke-1' />
    ),
    title: 'Smart Phones',
    productNumber: 167,
    productLink: '#'
  }
]

const ProductCategoryPage = () => {
  return <ProductCategory productCards={productCards} />
}

export default ProductCategoryPage
