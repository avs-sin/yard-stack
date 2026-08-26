'use client'

import type { ReactNode } from 'react'

import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'

import { RiBellLine, RiLockLine, RiMapPinLine, RiUserLine } from '@remixicon/react'

import { buttonVariants } from '@/components/ui/button'
import {
  DISTRIBUTOR_VENDOR_FIXTURE_ID,
  getDistributorVendorAccountTab,
  vendorAccountHref
} from '@/lib/distributor-vendors'

import CustomerProfile from './customer-profile'
import UpgradeCard from './upgrade-card'

const legacyTabs = [
  { id: 'overview', label: 'Overview', icon: RiUserLine, href: '/customer/overview' },
  { id: 'security', label: 'Security', icon: RiLockLine, href: '/customer/security' },
  { id: 'billing', label: 'Address & Billing', icon: RiMapPinLine, href: '/customer/billing' },
  { id: 'notifications', label: 'Notifications', icon: RiBellLine, href: '/customer/notifications' }
] as const

type Props = {
  activeTab: string
  children: ReactNode
}

const CustomerTabLayout = ({ activeTab, children }: Props) => {
  const pathname = usePathname()
  const params = useParams<{ id?: string }>()
  const onDistributorAccount = pathname.startsWith('/distributor/vendors/')
  const vendorId = params.id ?? String(DISTRIBUTOR_VENDOR_FIXTURE_ID)
  const activeDistributorTab = getDistributorVendorAccountTab(pathname)

  const tabs = onDistributorAccount
    ? legacyTabs.map(tab => ({
        ...tab,
        href: vendorAccountHref(vendorId, tab.id)
      }))
    : legacyTabs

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
            {tabs.map(tab => {
              const isActive = onDistributorAccount ? tab.id === activeDistributorTab : tab.href === activeTab

              return (
                <Link key={tab.label} href={tab.href} className={buttonVariants({ variant: isActive ? 'default' : 'ghost' })}>
                  <tab.icon className='size-4 shrink-0' />
                  <span className='hidden sm:inline'>{tab.label}</span>
                </Link>
              )
            })}
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

export default CustomerTabLayout
