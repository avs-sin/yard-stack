export const MANUFACTURER_PRODUCT_TABS = [
  { id: 'list', label: 'Product List', href: '/manufacturer/products' },
  { id: 'add', label: 'Add Product', href: '/manufacturer/products/add' },
  { id: 'categories', label: 'Category List', href: '/manufacturer/products/categories' }
] as const

export type ManufacturerProductTabId = (typeof MANUFACTURER_PRODUCT_TABS)[number]['id']

export function getManufacturerProductTab(pathname: string): ManufacturerProductTabId {
  if (pathname.startsWith('/manufacturer/products/add')) return 'add'
  if (pathname.startsWith('/manufacturer/products/categories')) return 'categories'

  return 'list'
}
