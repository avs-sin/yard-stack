import {
  RiBarChart2Line,
  RiBox1Line,
  RiReceiptLine,
  RiGroupLine,
  RiStoreLine,
  RiShoppingBagLine
} from '@remixicon/react'

import type { CaseflowRole } from '@/types/caseflow'
import { VENDOR_PORTAL_TABS } from '@/lib/vendor-portal'
import type { NavigationSection } from '@/views/pages/dashboard/menu-sheet'

const distributorNav: NavigationSection[] = [
  { title: 'Dashboard', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/distributor' },
  { title: 'Products', icon: <RiBox1Line className='size-4 shrink-0' />, href: '/distributor/products' },
  { title: 'Orders', icon: <RiReceiptLine className='size-4 shrink-0' />, href: '/distributor/orders' }
]

const vendorNavIcons = {
  overview: <RiBarChart2Line className='size-4 shrink-0' />,
  catalog: <RiBox1Line className='size-4 shrink-0' />,
  orders: <RiReceiptLine className='size-4 shrink-0' />,
  account: <RiGroupLine className='size-4 shrink-0' />
}

const vendorNav: NavigationSection[] = VENDOR_PORTAL_TABS.map(tab => ({
  title: tab.label,
  icon: vendorNavIcons[tab.id],
  href: tab.href
}))

const manufacturerNav: NavigationSection[] = [
  { title: 'Dashboard', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/manufacturer' },
  { title: 'Products', icon: <RiBox1Line className='size-4 shrink-0' />, href: '/manufacturer/products' },
  { title: 'Purchase Orders', icon: <RiReceiptLine className='size-4 shrink-0' />, href: '/manufacturer/purchase-orders' }
]

const storeNav: NavigationSection[] = [
  { title: 'Store', icon: <RiStoreLine className='size-4 shrink-0' />, href: '/store' },
  { title: 'Shop', icon: <RiShoppingBagLine className='size-4 shrink-0' />, href: '/store/shop' },
  { title: 'Orders', icon: <RiReceiptLine className='size-4 shrink-0' />, href: '/store/account/orders' },
  { title: 'Account', icon: <RiGroupLine className='size-4 shrink-0' />, href: '/store/account' }
]

const pickerNav: NavigationSection[] = [
  { title: 'Distributor', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/distributor' },
  { title: 'Vendor', icon: <RiGroupLine className='size-4 shrink-0' />, href: '/vendor' },
  { title: 'Manufacturer', icon: <RiStoreLine className='size-4 shrink-0' />, href: '/manufacturer' },
  { title: 'Store', icon: <RiShoppingBagLine className='size-4 shrink-0' />, href: '/store' }
]

export function getNavigationForRole(role: CaseflowRole | null): NavigationSection[] {
  if (role === 'distributor') return distributorNav
  if (role === 'vendor') return vendorNav
  if (role === 'manufacturer') return manufacturerNav
  if (role === 'store') return storeNav

  return pickerNav
}

export function isPortalAllowed(pathname: string, role: CaseflowRole | null): boolean {
  if (pathname === '/' || pathname.startsWith('/pages/')) return true
  if (pathname.startsWith('/store')) return role === 'store' || role === null

  if (pathname.startsWith('/distributor')) return role === 'distributor'
  if (pathname.startsWith('/manufacturer')) return role === 'manufacturer'

  if (pathname.startsWith('/vendor/catalog')) return role === 'vendor'
  if (pathname.startsWith('/vendor/cart')) return role === 'vendor'
  if (pathname.startsWith('/vendor/checkout')) return role === 'vendor'
  if (pathname.startsWith('/vendor/orders')) return role === 'vendor'
  if (pathname.startsWith('/vendor/account')) return role === 'vendor'
  if (pathname === '/vendor') return role === 'vendor'

  return true
}
