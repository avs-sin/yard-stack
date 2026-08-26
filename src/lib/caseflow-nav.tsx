import {
  RiBarChart2Line,
  RiBox1Line,
  RiReceiptLine,
  RiGroupLine,
  RiStoreLine,
  RiSettingsLine,
  RiShoppingCartLine,
  RiTruckLine
} from '@remixicon/react'

import type { CaseflowRole } from '@/types/caseflow'
import type { NavigationSection } from '@/views/pages/dashboard/menu-sheet'

const distributorNav: NavigationSection[] = [
  { title: 'Dashboard', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/distributor' },
  {
    title: 'Products',
    icon: <RiBox1Line className='size-4 shrink-0' />,
    items: [
      { title: 'Product List', href: '/distributor/products' },
      { title: 'Add Product', href: '/products/add' },
      { title: 'Category List', href: '/products/categories-list' },
      { title: 'Discount Coupons', href: '/products/discount-coupons' }
    ]
  },
  {
    title: 'Orders',
    icon: <RiReceiptLine className='size-4 shrink-0' />,
    items: [
      { title: 'Order List', href: '/distributor/orders' },
      { title: 'Order Details', href: `/distributor/orders/5434` },
      { title: 'Order Tracking', href: `/distributor/orders/5434/tracking` }
    ]
  },
  {
    title: 'Vendors',
    icon: <RiGroupLine className='size-4 shrink-0' />,
    items: [
      { title: 'All Vendors', href: '/customer/all' },
      { title: 'Vendor Account', href: '/customer/overview' },
      { title: 'Security', href: '/customer/security' },
      { title: 'Address & Billing', href: '/customer/billing' },
      { title: 'Notifications', href: '/customer/notifications' }
    ]
  },
  {
    title: 'Manufacturers',
    icon: <RiStoreLine className='size-4 shrink-0' />,
    items: [
      { title: 'Manufacturer List', href: '/vendor/list' },
      { title: 'Add Manufacturer', href: '/vendor/create' },
      { title: 'Manufacturer Details', href: '/vendor/details' }
    ]
  },
  {
    title: 'Settings',
    icon: <RiSettingsLine className='size-4 shrink-0' />,
    items: [
      { title: 'Distributor Details', href: '/settings/store' },
      { title: 'Payments', href: '/settings/payments' },
      { title: 'Checkout', href: '/settings/checkout' },
      { title: 'Shipping & Delivery', href: '/settings/shipping' },
      { title: 'Locations', href: '/settings/locations' },
      { title: 'Notifications', href: '/settings/notifications' }
    ]
  }
]

const vendorNav: NavigationSection[] = [
  { title: 'Dashboard', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/vendor' },
  { title: 'Catalog', icon: <RiBox1Line className='size-4 shrink-0' />, href: '/vendor/catalog' },
  { title: 'Cart', icon: <RiShoppingCartLine className='size-4 shrink-0' />, href: '/vendor/cart' },
  { title: 'Checkout', icon: <RiReceiptLine className='size-4 shrink-0' />, href: '/vendor/checkout' },
  {
    title: 'Orders',
    icon: <RiTruckLine className='size-4 shrink-0' />,
    items: [
      { title: 'Order List', href: '/vendor/orders' },
      { title: 'Order Details', href: '/vendor/orders/5434' },
      { title: 'Order Tracking', href: '/vendor/orders/5434/tracking' }
    ]
  },
  {
    title: 'Account',
    icon: <RiGroupLine className='size-4 shrink-0' />,
    items: [
      { title: 'Overview', href: '/customer/overview' },
      { title: 'Security', href: '/customer/security' },
      { title: 'Address & Billing', href: '/customer/billing' },
      { title: 'Notifications', href: '/customer/notifications' }
    ]
  },
  { title: 'Delivery Locations', icon: <RiStoreLine className='size-4 shrink-0' />, href: '/settings/locations' }
]

const manufacturerNav: NavigationSection[] = [
  { title: 'Dashboard', icon: <RiBarChart2Line className='size-4 shrink-0' />, href: '/manufacturer' },
  {
    title: 'Products',
    icon: <RiBox1Line className='size-4 shrink-0' />,
    items: [
      { title: 'Product List', href: '/manufacturer/products' },
      { title: 'Add Product', href: '/products/add' },
      { title: 'Categories', href: '/products/categories-list' }
    ]
  },
  {
    title: 'Purchase Orders',
    icon: <RiReceiptLine className='size-4 shrink-0' />,
    items: [
      { title: 'Purchase Order List', href: '/manufacturer/purchase-orders' },
      { title: 'Purchase Order Details', href: '/manufacturer/purchase-orders/5434-GHOST' },
      { title: 'Purchase Order Tracking', href: '/manufacturer/purchase-orders/5434-GHOST/tracking' }
    ]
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
  if (pathname === '/vendor') return role === 'vendor'

  return true
}
