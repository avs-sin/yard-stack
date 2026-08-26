export type ProductStatus = 'Scheduled' | 'Publish' | 'Published' | 'Inactive'
export type ProductStock = 'In_Stock' | 'Out_of_Stock'
export type ProductCategory =
  | 'Household'
  | 'Office'
  | 'Electronics'
  | 'Shoes'
  | 'Accessories'
  | 'Game'
  | 'Energy Drinks'
  | 'Cocktail Mixers'
  | 'Cocktail Syrups'
  | 'Non-Alcoholic Spirits'

export type Product = {
  id: string
  product_name: string
  category: ProductCategory
  stock: ProductStock
  sku: number | string
  price: string
  qty: number
  status: ProductStatus
  image: string
  product_brand: string
  description?: string | null
}
