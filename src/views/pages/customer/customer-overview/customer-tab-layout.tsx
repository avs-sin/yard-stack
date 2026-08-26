// React Imports
import type { ReactNode } from 'react'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import { RiBellLine, RiLockLine, RiMapPinLine, RiUserLine } from '@remixicon/react'

// Component Imports
import { buttonVariants } from '@/components/ui/button'

import CustomerProfile from './customer-profile'
import UpgradeCard from './upgrade-card'

const tabs = [
  { label: 'Overview', icon: RiUserLine, href: '/customer/overview' },
  { label: 'Security', icon: RiLockLine, href: '/customer/security' },
  { label: 'Address & Billing', icon: RiMapPinLine, href: '/customer/billing' },
  { label: 'Notifications', icon: RiBellLine, href: '/customer/notifications' }
]

// Props
type Props = {
  activeTab: string
  children: ReactNode
}

const CustomerTabLayout = ({ activeTab, children }: Props) => {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col justify-between gap-4 md:flex-row md:items-center'>
        <div className='space-y-1'>
          <h5 className='text-foreground text-lg font-medium'>Tuscan Cove · Customer ID #1001</h5>
          <p className='text-muted-foreground text-sm'>Restaurant account since Jul 8, 2026</p>
        </div>
        <Link
          href='#'
          className={
            buttonVariants({ variant: 'destructive' }) +
            ' bg-destructive/10 text-destructive hover:bg-destructive/20 border-none shadow-none'
          }
        >
          Delete Customer
        </Link>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
        <div className='order-2 space-y-6 lg:order-1'>
          <CustomerProfile />
          <UpgradeCard />
        </div>

        <div className='order-1 space-y-6 lg:order-2 lg:col-span-2'>
          <div className='flex flex-wrap gap-1 max-sm:justify-center'>
            {tabs.map(tab => (
              <Link
                key={tab.label}
                href={tab.href}
                className={buttonVariants({ variant: tab.href === activeTab ? 'default' : 'ghost' })}
              >
                <tab.icon className='size-4 shrink-0' />
                <span className='hidden sm:inline'>{tab.label}</span>
              </Link>
            ))}
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

export default CustomerTabLayout
