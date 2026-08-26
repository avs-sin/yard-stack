'use client'

import type { ReactNode } from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { RiBarChart2Line, RiBox1Line, RiReceiptLine, RiUserLine } from '@remixicon/react'

import { buttonVariants } from '@/components/ui/button'
import { getVendorPortalTab, VENDOR_PORTAL_TABS } from '@/lib/vendor-portal'
import { cn } from '@/lib/utils'

const tabIcons = {
  overview: RiBarChart2Line,
  catalog: RiBox1Line,
  orders: RiReceiptLine,
  account: RiUserLine
} as const

type Props = {
  children: ReactNode
}

const VendorTabLayout = ({ children }: Props) => {
  const pathname = usePathname()
  const activeTab = getVendorPortalTab(pathname)

  return (
    <div className='space-y-6'>
      <div className='bg-card flex flex-wrap gap-1 rounded-xl border p-1.5'>
        {VENDOR_PORTAL_TABS.map(tab => {
          const Icon = tabIcons[tab.id]

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={cn(buttonVariants({ variant: tab.id === activeTab ? 'default' : 'ghost' }), 'flex-1 justify-center')}
            >
              <Icon className='size-4 shrink-0' />
              {tab.label}
            </Link>
          )
        })}
      </div>
      {children}
    </div>
  )
}

export default VendorTabLayout
