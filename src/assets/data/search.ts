// React Imports
import type { ElementType } from 'react'

// Third-party Imports
import {
  RiHome4Line,
  RiBox1Line,
  RiAddBoxLine,
  RiFolderLine,
  RiCouponLine,
  RiFileList3Line,
  RiFileTextLine,
  RiTruckLine,
  RiGroupLine,
  RiAccountCircleLine,
  RiShieldUserLine,
  RiBankCardLine,
  RiNotification3Line,
  RiStoreLine,
  RiStore2Line,
  RiUserAddLine,
  RiStarLine,
  RiUserSharedLine,
  RiShoppingBag3Line,
  RiSecurePaymentLine,
  RiShoppingCartLine,
  RiMapPinLine,
  RiBarChart2Line,
  RiReceiptLine,
  RiLayoutGridLine
} from '@remixicon/react'

export type SearchData = {
  title: string
  data: {
    icon: ElementType
    name: string
    href: string
    shortcut?: string
    openInNewTab?: boolean
    tags?: string[]
  }[]
}

export const searchData: SearchData[] = [
  {
    title: 'Dashboard',
    data: [
      {
        icon: RiHome4Line,
        name: 'Home',
        href: '/',
        tags: ['dashboard', 'home', 'overview']
      }
    ]
  },
  {
    title: 'Products',
    data: [
      {
        icon: RiBox1Line,
        name: 'Product List',
        href: '/products/list',
        tags: ['products', 'list', 'inventory']
      },
      {
        icon: RiAddBoxLine,
        name: 'Add Product',
        href: '/products/add',
        tags: ['products', 'add', 'create', 'new']
      },
      {
        icon: RiFolderLine,
        name: 'Category List',
        href: '/products/categories-list',
        tags: ['categories', 'category', 'product categories']
      },
      {
        icon: RiCouponLine,
        name: 'Discount Coupons',
        href: '/products/discount-coupons',
        tags: ['discount', 'coupons', 'promo', 'promotions']
      }
    ]
  },
  {
    title: 'Orders',
    data: [
      {
        icon: RiFileList3Line,
        name: 'Order List',
        href: '/order/list',
        tags: ['orders', 'list', 'all orders']
      },
      {
        icon: RiFileTextLine,
        name: 'Order Details',
        href: '/order/details',
        tags: ['order', 'details', 'single order']
      },
      {
        icon: RiTruckLine,
        name: 'Order Tracking',
        href: '/order/tracking',
        tags: ['order', 'tracking', 'shipment', 'delivery']
      }
    ]
  },
  {
    title: 'Customers',
    data: [
      {
        icon: RiGroupLine,
        name: 'All Customers',
        href: '/customer/all',
        tags: ['customers', 'users', 'clients']
      },
      {
        icon: RiAccountCircleLine,
        name: 'Customer Overview',
        href: '/customer/overview',
        tags: ['customer', 'overview', 'profile']
      },
      {
        icon: RiShieldUserLine,
        name: 'Customer Security',
        href: '/customer/security',
        tags: ['customer', 'security', 'password', '2fa']
      },
      {
        icon: RiBankCardLine,
        name: 'Address & Billing',
        href: '/customer/billing',
        tags: ['customer', 'billing', 'address', 'payment']
      },
      {
        icon: RiNotification3Line,
        name: 'Customer Notifications',
        href: '/customer/notifications',
        tags: ['customer', 'notifications', 'alerts']
      }
    ]
  },
  {
    title: 'Vendors',
    data: [
      {
        icon: RiStoreLine,
        name: 'Vendor List',
        href: '/vendor/list',
        tags: ['vendors', 'list', 'suppliers']
      },
      {
        icon: RiUserAddLine,
        name: 'Vendor Create',
        href: '/vendor/create',
        tags: ['vendor', 'create', 'add', 'new vendor']
      },
      {
        icon: RiStore2Line,
        name: 'Vendor Details',
        href: '/vendor/details',
        tags: ['vendor', 'details', 'profile']
      }
    ]
  },
  {
    title: 'Settings',
    data: [
      {
        icon: RiStarLine,
        name: 'Reviews',
        href: '/settings/reviews',
        tags: ['settings', 'reviews', 'ratings', 'feedback']
      },
      {
        icon: RiUserSharedLine,
        name: 'Referrals',
        href: '/settings/referrals',
        tags: ['settings', 'referrals', 'affiliate', 'invite']
      },
      {
        icon: RiShoppingBag3Line,
        name: 'Store Details',
        href: '/settings/store',
        tags: ['settings', 'store', 'shop details']
      },
      {
        icon: RiSecurePaymentLine,
        name: 'Payments',
        href: '/settings/payments',
        tags: ['settings', 'payments', 'payment methods', 'billing']
      },
      {
        icon: RiShoppingCartLine,
        name: 'Checkout',
        href: '/settings/checkout',
        tags: ['settings', 'checkout', 'purchase flow']
      },
      {
        icon: RiTruckLine,
        name: 'Shipping & Delivery',
        href: '/settings/shipping',
        tags: ['settings', 'shipping', 'delivery', 'logistics']
      },
      {
        icon: RiMapPinLine,
        name: 'Locations',
        href: '/settings/locations',
        tags: ['settings', 'locations', 'regions', 'zones']
      },
      {
        icon: RiNotification3Line,
        name: 'Notifications',
        href: '/settings/notifications',
        tags: ['settings', 'notifications', 'alerts', 'emails']
      }
    ]
  }
]

export const searchSuggestions = [
  {
    title: 'Dashboard',
    href: '/',
    icon: RiBarChart2Line
  },
  {
    title: 'Order List',
    href: '/order/list',
    icon: RiReceiptLine
  },
  {
    title: 'All Customers',
    href: '/customer/all',
    icon: RiGroupLine
  },
  {
    title: 'User Profile',
    href: '/user/profile',
    icon: RiLayoutGridLine
  }
]
