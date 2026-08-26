import { ShoppingBagIcon, BoxIcon, FileIcon, BadgeDollarSignIcon } from 'lucide-react'

import type { NavigationSection } from '@/shopix/components/blocks/menu-sheet'

const iconClassName = 'size-4 shrink-0'

export const mainNavigation: NavigationSection[] = [
  {
    title: 'Pages',
    icon: <FileIcon className={iconClassName} />,
    columns: [
      {
        groups: [
          {
            title: 'Store',
            items: [
              { title: 'Home', href: '/store' },
              { title: 'Shop', href: '/store/shop' },
              { title: 'Categories', href: '/store/shop' },
              { title: 'Contact', href: '/store/contact' }
            ]
          }
        ]
      },
      {
        groups: [
          {
            title: 'Account',
            items: [
              { title: 'My Account', href: '/store/account' },
              { title: 'My Wishlist', href: '/store/account/wishlist' },
              { title: 'My Orders', href: '/store/account/orders' },
              { title: 'Track Order', href: '/store/account/track-order' }
            ]
          }
        ]
      },
      {
        groups: [
          {
            title: 'Checkout',
            items: [
              { title: 'Cart & Checkout', href: '/store/checkout' },
              { title: 'FAQ', href: '/store/faq' },
              { title: 'Help', href: '/store/help' }
            ]
          }
        ]
      }
    ]
  },
  {
    title: 'Shop',
    icon: <ShoppingBagIcon className={iconClassName} />,
    href: '/store/shop'
  },
  {
    title: "Today's Deal",
    icon: <BadgeDollarSignIcon className={iconClassName} />,
    href: '/store/shop'
  },
  {
    title: 'New Arrivals',
    icon: <BoxIcon className={iconClassName} />,
    href: '/store/shop'
  }
]
