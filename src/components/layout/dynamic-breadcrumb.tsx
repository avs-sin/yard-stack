'use client'

// Next Imports
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Third-party Imports
import { RiHomeLine } from '@remixicon/react'

// Component Imports
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

const PATH_LABELS: Record<string, string> = {
  'products/list': 'Product List',
  'products/add': 'Add Product',
  'products/categories-list': 'Category List',
  'distributor/products/add': 'Add Product',
  'distributor/products/categories': 'Category List',
  'manufacturer/products/add': 'Add Product',
  'manufacturer/products/categories': 'Category List',
  'distributor/orders': 'Orders',
  'distributor/manufacturers': 'Manufacturers',
  'distributor/manufacturers/1': 'Ghost Energy',
  'manufacturer/purchase-orders': 'Purchase Orders',
  'manufacturer/purchase-orders/5434-GHOST': '5434-GHOST',
  'products/discount-coupons': 'Discount Coupons',
  'order/list': 'Order List',
  'order/details': 'Order Details',
  'order/tracking': 'Order Tracking',
  'customer/all': 'All Customers',
  'customer/overview': 'Customer Overview',
  'customer/security': 'Security',
  'customer/billing': 'Address & Billing',
  'customer/notifications': 'Notifications',
  'distributor/vendors': 'Vendors',
  'distributor/vendors/1001': 'Tuscan Cove',
  'distributor/vendors/1001/security': 'Security',
  'distributor/vendors/1001/billing': 'Address & Billing',
  'distributor/vendors/1001/notifications': 'Notifications',
  'vendor/list': 'Vendor List',
  'vendor/create': 'Create Vendor',
  'vendor/details': 'Vendor Details',
  'settings/store': 'Store Details',
  'user/profile': 'Profile',
  'user/connections': 'Connections',
  'user/projects': 'Projects',
  'user/teams': 'Teams'
}

const SEGMENT_LABELS: Record<string, string> = {
  products: 'Products',
  vendors: 'Vendors',
  manufacturers: 'Manufacturers',
  orders: 'Orders',
  order: 'Order',
  customer: 'Customer',
  vendor: 'Vendor',
  settings: 'Settings',
  user: 'User'
}

const SEGMENT_HREFS: Record<string, string> = {
  distributor: '/distributor',
  manufacturer: '/manufacturer',
  customer: '/customer/all',
  vendor: '/vendor',
  settings: '/settings/store',
  user: '/user/profile'
}

const PATH_HREFS: Record<string, string> = {
  'distributor/products': '/distributor/products',
  'distributor/orders': '/distributor/orders',
  'distributor/vendors': '/distributor/vendors',
  'distributor/vendors/1001': '/distributor/vendors/1001',
  'distributor/manufacturers': '/distributor/manufacturers',
  'manufacturer/products': '/manufacturer/products',
  'manufacturer/purchase-orders': '/manufacturer/purchase-orders'
}

const DynamicBreadcrumb = () => {
  // Hooks
  const pathname = usePathname()

  // Vars
  const segments = pathname.split('/').filter(Boolean)
  const isDashboard = segments.length === 0

  return (
    <Breadcrumb className='overflow-x-auto'>
      <BreadcrumbList className='flex-nowrap text-inherit *:whitespace-nowrap'>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href='/' />} className='hover:text-primary-foreground'>
            <RiHomeLine className='size-4.5' />
          </BreadcrumbLink>
        </BreadcrumbItem>

        {isDashboard ? (
          <>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href='/' />} className='hover:text-primary-foreground'>
                Dashboards
              </BreadcrumbLink>
            </BreadcrumbItem>
          </>
        ) : (
          <>
            {segments.map((seg, i) => {
              const isLast = i === segments.length - 1
              const fullPath = segments.slice(0, i + 1).join('/')

              const label =
                PATH_LABELS[fullPath] ??
                SEGMENT_LABELS[seg] ??
                seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())

              const href = PATH_HREFS[fullPath] ?? SEGMENT_HREFS[seg]

              return (
                <span key={seg} className='contents'>
                  <BreadcrumbSeparator>/</BreadcrumbSeparator>
                  <BreadcrumbItem>
                    {!isLast && href ? (
                      <BreadcrumbLink render={<Link href={href} />} className='hover:text-primary-foreground'>
                        {label}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className='text-inherit'>{label}</BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                </span>
              )
            })}
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default DynamicBreadcrumb
