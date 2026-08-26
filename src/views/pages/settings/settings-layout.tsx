'use client'

// Next Imports
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Third-party Imports
import {
  RiBellLine,
  RiBankCardLine,
  RiMapPinLine,
  RiArchiveLine,
  RiShoppingCartLine,
  RiStoreLine
} from '@remixicon/react'

// Component Imports
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/settings/store', icon: RiStoreLine, label: 'Store Details' },
  { href: '/settings/payments', icon: RiBankCardLine, label: 'Payments' },
  { href: '/settings/checkout', icon: RiShoppingCartLine, label: 'Checkout' },
  { href: '/settings/shipping', icon: RiArchiveLine, label: 'Shipping & Delivery' },
  { href: '/settings/locations', icon: RiMapPinLine, label: 'Locations' },
  { href: '/settings/notifications', icon: RiBellLine, label: 'Notifications' }
]

const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
  // Hooks
  const pathname = usePathname()

  return (
    <div className='grid grid-cols-4 gap-y-6 max-lg:grid-cols-1 lg:gap-6'>
      <nav className='col-span-1 flex flex-col gap-1'>
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                'justify-start gap-2',
                isActive && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
              )}
            >
              <Icon className='size-4' />
              {label}
            </Link>
          )
        })}
      </nav>
      <div className='col-span-3 max-lg:col-span-1'>{children}</div>
    </div>
  )
}

export default SettingsLayout
