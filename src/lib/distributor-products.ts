import type { CaseflowRole } from '@/types/caseflow'

export const DISTRIBUTOR_PRODUCT_TABS = [
  { id: 'list', label: 'Product List', href: '/distributor/products' },
  { id: 'add', label: 'Add Product', href: '/distributor/products/add' },
  { id: 'categories', label: 'Category List', href: '/distributor/products/categories' }
] as const

export type DistributorProductTabId = (typeof DISTRIBUTOR_PRODUCT_TABS)[number]['id']

export function getDistributorProductTab(pathname: string): DistributorProductTabId {
  if (pathname.startsWith('/distributor/products/add')) return 'add'
  if (pathname.startsWith('/distributor/products/categories')) return 'categories'

  return 'list'
}

export function getProductAddHref(role: CaseflowRole | null | undefined) {
  if (role === 'manufacturer') return '/manufacturer/products/add'

  return '/distributor/products/add'
}
