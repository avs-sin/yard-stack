import {
  RiBarChart2Line,
  RiBox1Line,
  RiReceiptLine,
  RiGroupLine,
  RiStoreLine,
  RiSettingsLine,
  RiTruckLine
} from '@remixicon/react'

import type { CaseflowRole } from '@/types/caseflow'
import { DISTRIBUTOR_MANUFACTURERS_HREF } from '@/lib/distributor-manufacturers'
import { DISTRIBUTOR_PRODUCT_TABS } from '@/lib/distributor-products'
import { DISTRIBUTOR_VENDORS_HREF } from '@/lib/distributor-vendors'
import { MANUFACTURER_PRODUCT_TABS } from '@/lib/manufacturer-products'
import { VENDOR_PORTAL_TABS } from '@/lib/vendor-portal'
import type { NavigationSection } from '@/views/pages/dashboard/menu-sheet'

const distributorNav: NavigationSection[] = [
  { title: 'Dashboard', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/distributor' },
  {
    title: 'Products',
    icon: <RiBox1Line className='size-4 shrink-0' />,
    href: DISTRIBUTOR_PRODUCT_TABS[0].href
  },
  { title: 'Orders', icon: <RiReceiptLine className='size-4 shrink-0' />, href: '/distributor/orders' },
  { title: 'Vendors', icon: <RiGroupLine className='size-4 shrink-0' />, href: DISTRIBUTOR_VENDORS_HREF },
  { title: 'Manufacturers', icon: <RiStoreLine className='size-4 shrink-0' />, href: DISTRIBUTOR_MANUFACTURERS_HREF },
  { title: 'Settings', icon: <RiSettingsLine className='size-4 shrink-0' />, href: '/settings/store' }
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
  {
    title: 'Products',
    icon: <RiBox1Line className='size-4 shrink-0' />,
    href: MANUFACTURER_PRODUCT_TABS[0].href
  },
  {
    title: 'Purchase Orders',
    icon: <RiReceiptLine className='size-4 shrink-0' />,
    href: '/manufacturer/purchase-orders'
  },
  { title: 'Shipping & Delivery', icon: <RiTruckLine className='size-4 shrink-0' />, href: '/settings/shipping' },
  { title: 'Locations', icon: <RiStoreLine className='size-4 shrink-0' />, href: '/settings/locations' },
  { title: 'Company', icon: <RiSettingsLine className='size-4 shrink-0' />, href: '/settings/store' }
]

const pickerNav: NavigationSection[] = [
  { title: 'Distributor', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/distributor' },
  { title: 'Vendor', icon: <RiGroupLine className='size-4 shrink-0' />, href: '/vendor' },
  { title: 'Manufacturer', icon: <RiStoreLine className='size-4 shrink-0' />, href: '/manufacturer' }
]

export function getNavigationForRole(role: CaseflowRole | null): NavigationSection[] {
  if (role === 'distributor') return distributorNav
  if (role === 'vendor') return vendorNav
  if (role === 'manufacturer') return manufacturerNav

  return pickerNav
}

export function isPortalAllowed(pathname: string, role: CaseflowRole | null): boolean {
  if (pathname === '/' || pathname.startsWith('/pages/')) return true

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
