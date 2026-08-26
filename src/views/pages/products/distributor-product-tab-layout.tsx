'use client'

import type { ReactNode } from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { RiAddLine, RiBox1Line, RiFolderLine } from '@remixicon/react'

import { buttonVariants } from '@/components/ui/button'
import { DISTRIBUTOR_PRODUCT_TABS, getDistributorProductTab } from '@/lib/distributor-products'
import { cn } from '@/lib/utils'

const tabIcons = {
  list: RiBox1Line,
  add: RiAddLine,
  categories: RiFolderLine
} as const

type Props = {
  children: ReactNode
}

const DistributorProductTabLayout = ({ children }: Props) => {
  const pathname = usePathname()
  const activeTab = getDistributorProductTab(pathname)

  return (
    <div className='space-y-6'>
      <div className='bg-card flex flex-wrap gap-1 rounded-xl border p-1.5'>
        {DISTRIBUTOR_PRODUCT_TABS.map(tab => {
          const Icon = tabIcons[tab.id]

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={cn(
                buttonVariants({ variant: tab.id === activeTab ? 'default' : 'ghost' }),
                'flex-1 justify-center'
              )}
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

export default DistributorProductTabLayout
