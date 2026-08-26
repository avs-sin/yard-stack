import { ShoppingBagIcon, HouseIcon, ReceiptIcon, UserIcon } from 'lucide-react'

import type { NavigationSection } from '@/shopix/components/blocks/menu-sheet'

const iconClassName = 'size-4 shrink-0'

export const mainNavigation: NavigationSection[] = [
  {
    title: 'Home',
    icon: <HouseIcon className={iconClassName} />,
    href: '/store'
  },
  {
    title: 'Shop',
    icon: <ShoppingBagIcon className={iconClassName} />,
    href: '/store/shop'
  },
  {
    title: 'Orders',
    icon: <ReceiptIcon className={iconClassName} />,
    href: '/store/account/orders'
  },
  {
    title: 'Account',
    icon: <UserIcon className={iconClassName} />,
    href: '/store/account'
  }
]
