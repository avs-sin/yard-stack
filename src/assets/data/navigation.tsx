// Third-party Imports
import {
  RiBarChart2Line,
  RiBox1Line,
  RiReceiptLine,
  RiGroupLine,
  RiStoreLine,
  RiSettingsLine,
  RiLayoutGridLine
} from '@remixicon/react'

// Type Imports
import type { NavigationSection } from '@/views/pages/dashboard/menu-sheet'

export const navigationData: NavigationSection[] = [
  {
    title: 'Dashboard',
    icon: <RiBarChart2Line className='size-4 shrink-0' />,
    href: '/'
  },
  {
    title: 'Products',
    icon: <RiBox1Line className='size-4 shrink-0' />,
    items: [
      { title: 'Product List', href: '/products/list' },
      { title: 'Add Product', href: '/products/add' },
      { title: 'Category List', href: '/products/categories-list' },
      { title: 'Discount Coupons', href: '/products/discount-coupons' }
    ]
  },
  {
    title: 'Order',
    icon: <RiReceiptLine className='size-4 shrink-0' />,
    items: [
      { title: 'Order List', href: '/order/list' },
      { title: 'Order Details', href: '/order/details' },
      { title: 'Order Tracking', href: '/order/tracking' }
    ]
  },
  {
    title: 'Customer',
    icon: <RiGroupLine className='size-4 shrink-0' />,
    items: [
      { title: 'All Customers', href: '/customer/all' },
      { title: 'Overview', href: '/customer/overview' },
      { title: 'Security', href: '/customer/security' },
      { title: 'Address & Billing', href: '/customer/billing' },
      { title: 'Notifications', href: '/customer/notifications' }
    ]
  },
  {
    title: 'Vendors',
    icon: <RiStoreLine className='size-4 shrink-0' />,
    items: [
      { title: 'Vendor List', href: '/vendor/list' },
      { title: 'Vendor Create', href: '/vendor/create' },
      { title: 'Vendor Details', href: '/vendor/details' }
    ]
  },
  {
    title: 'Settings',
    icon: <RiSettingsLine className='size-4 shrink-0' />,
    items: [
      { title: 'Reviews', href: '/settings/reviews' },
      { title: 'Referrals', href: '/settings/referrals' },
      { type: 'label', title: 'Store Settings' },
      { title: 'Store Details', href: '/settings/store' },
      { title: 'Payments', href: '/settings/payments' },
      { title: 'Checkout', href: '/settings/checkout' },
      { title: 'Shipping & Delivery', href: '/settings/shipping' },
      { title: 'Locations', href: '/settings/locations' },
      { title: 'Notifications', href: '/settings/notifications' }
    ]
  },
  {
    title: 'Pages',
    icon: <RiLayoutGridLine className='size-4 shrink-0' />,
    groups: [
      {
        groupTitle: 'User Profile',
        items: [
          { title: 'Profile', href: '/user/profile' },
          { title: 'Teams', href: '/user/teams' },
          { title: 'Projects', href: '/user/projects' },
          { title: 'Connections', href: '/user/connections' }
        ]
      },
      {
        groupTitle: 'Miscellaneous',
        items: [
          { title: 'Error', href: '/pages/misc/error-page-404' },
          { title: 'Forbidden', href: '/pages/misc/forbidden-403' },
          { title: 'Under Maintenance', href: '/pages/misc/maintenance-page' },
          { title: 'Server Error', href: '/pages/misc/server-error-500' },
          { title: 'Unauthorized Access', href: '/pages/misc/unauthorized-access-401' }
        ]
      },
      {
        groupTitle: 'Authentication Basic',
        items: [
          { title: 'Login', href: '/pages/auth/login-v1' },
          { title: 'Register', href: '/pages/auth/register-v1' },
          { title: 'Verify Email', href: '/pages/auth/verify-email-v1' },
          { title: 'Reset Password', href: '/pages/auth/reset-password-v1' },
          { title: 'Forgot Password', href: '/pages/auth/forgot-password-v1' },
          { title: 'Two Steps', href: '/pages/auth/two-steps-v1' }
        ]
      },
      {
        groupTitle: 'Authentication Cover',
        items: [
          { title: 'Login', href: '/pages/auth/login-v2' },
          { title: 'Register', href: '/pages/auth/register-v2' },
          { title: 'Verify Email', href: '/pages/auth/verify-email-v2' },
          { title: 'Reset Password', href: '/pages/auth/reset-password-v2' },
          { title: 'Forgot Password', href: '/pages/auth/forgot-password-v2' },
          { title: 'Two Steps', href: '/pages/auth/two-steps-v2' }
        ]
      }
    ]
  }
]
