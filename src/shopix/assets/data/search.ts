import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import {
  HomeIcon,
  ShoppingCartIcon,
  UserIcon,
  StarIcon,
  ClipboardListIcon,
  SettingsIcon,
  ShoppingBagIcon,
  Grid3x3Icon,
  PackageIcon,
  CreditCardIcon,
  GiftIcon,
  MapPinIcon,
  BellIcon,
  RotateCcwIcon,
  HelpCircleIcon,
  FileTextIcon,
  PhoneIcon,
  MessageSquareIcon,
  CheckCircleIcon,
  BarChart3Icon,
  LogInIcon,
  UserPlusIcon,
  KeyRoundIcon,
  type LucideProps
} from 'lucide-react'

export type SearchData = {
  title: string
  data: {
    icon: ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>>
    name: string
    href: string
    shortcut?: string
    openInNewTab?: boolean
  }[]
}

export const searchData: SearchData[] = [
  {
    title: 'Shopping',
    data: [
      {
        icon: HomeIcon,
        name: 'Home',
        href: '/store'
      },
      {
        icon: ShoppingBagIcon,
        name: 'Shop',
        href: '/store/shop'
      },
      {
        icon: Grid3x3Icon,
        name: 'Categories',
        href: '/store/category'
      },
      {
        icon: ShoppingCartIcon,
        name: 'Cart',
        href: '/store/checkout'
      },
      {
        icon: CreditCardIcon,
        name: 'Checkout',
        href: '/store/checkout'
      },
      {
        icon: BarChart3Icon,
        name: 'Compare Products',
        href: '/store/compare'
      }
    ]
  },
  {
    title: 'Account',
    data: [
      {
        icon: UserIcon,
        name: 'Account',
        href: '/store/account'
      },
      {
        icon: ClipboardListIcon,
        name: 'Orders',
        href: '/store/account/orders'
      },
      {
        icon: PackageIcon,
        name: 'Order Details',
        href: '/store/account/orders/details'
      },
      {
        icon: StarIcon,
        name: 'Wishlist',
        href: '/store/account/wishlist'
      },
      {
        icon: MapPinIcon,
        name: 'Addresses',
        href: '/store/account/addresses'
      },
      {
        icon: CreditCardIcon,
        name: 'Payments',
        href: '/store/account/payments'
      },
      {
        icon: GiftIcon,
        name: 'Gift Cards',
        href: '/store/account/gift-cards'
      },
      {
        icon: RotateCcwIcon,
        name: 'Returns & Exchanges',
        href: '/store/account/exchange-return'
      },
      {
        icon: CheckCircleIcon,
        name: 'Return Refunds',
        href: '/store/account/return-refunds'
      },
      {
        icon: BellIcon,
        name: 'Newsletter',
        href: '/store/account/email-newsletter'
      },
      {
        icon: HelpCircleIcon,
        name: 'Support Tickets',
        href: '/store/account/support-ticket'
      },
      {
        icon: PackageIcon,
        name: 'Track Order',
        href: '/store/account/track-order'
      },
      {
        icon: CreditCardIcon,
        name: 'Wallet',
        href: '/store/account/wallet'
      }
    ]
  },
  {
    title: 'Content & Info',
    data: [
      {
        icon: HelpCircleIcon,
        name: 'FAQ',
        href: '/store/faq'
      },
      {
        icon: SettingsIcon,
        name: 'Help Center',
        href: '/store/help'
      },
      {
        icon: FileTextIcon,
        name: 'Privacy Policy',
        href: '/store/privacy-policy'
      },
      {
        icon: FileTextIcon,
        name: 'Return Policy',
        href: '/store/return-policy'
      },
      {
        icon: PhoneIcon,
        name: 'Contact Us',
        href: '/store/contact'
      }
    ]
  },
  {
    title: 'Product & Review',
    data: [
      {
        icon: MessageSquareIcon,
        name: 'Write Review',
        href: '/store/write-review'
      }
    ]
  },
  {
    title: 'Authentication',
    data: [
      {
        icon: LogInIcon,
        name: 'Login',
        href: '/pages/auth/login-v1'
      },
      {
        icon: UserPlusIcon,
        name: 'Register',
        href: '/pages/auth/register-v1'
      },
      {
        icon: KeyRoundIcon,
        name: 'Forgot Password',
        href: '/pages/auth/forgot-password-v1'
      },
      {
        icon: KeyRoundIcon,
        name: 'Reset Password',
        href: '/pages/auth/reset-password-v1'
      },
      {
        icon: KeyRoundIcon,
        name: 'Two Factor Authentication',
        href: '/two-factor-auth'
      },
      {
        icon: FileTextIcon,
        name: 'Verify Email',
        href: '/verify-email'
      }
    ]
  }
]
