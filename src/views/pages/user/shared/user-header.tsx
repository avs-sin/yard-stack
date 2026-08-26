'use client'

// React Imports
import type { ReactNode } from 'react'

// Next Imports
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Third-party Imports
import {
  RiCalendarLine,
  RiLinksLine,
  RiLayoutGridLine,
  RiMapPinLine,
  RiPaletteLine,
  RiGroupLine,
  RiUserFollowLine,
  RiUserLine
} from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'
import { cn } from '@/lib/utils'

const tabs = [
  { title: 'Profile', href: '/user/profile', icon: <RiUserLine className='size-4 shrink-0' /> },
  { title: 'Teams', href: '/user/teams', icon: <RiGroupLine className='size-4 shrink-0' /> },
  { title: 'Projects', href: '/user/projects', icon: <RiLayoutGridLine className='size-4 shrink-0' /> },
  { title: 'Connections', href: '/user/connections', icon: <RiLinksLine className='size-4 shrink-0' /> }
]

const UserHeader = ({ children }: { children: ReactNode }) => {
  // Hooks
  const pathname = usePathname()
  const { session } = useCaseflowSession()
  const isVendor = session?.role === 'vendor'
  const displayName = isVendor ? VENDOR_COMPANY_NAME : 'Phil Ohme'
  const initials = isVendor ? 'TC' : 'PO'

  return (
    <div className='space-y-6'>
      <div className='overflow-hidden rounded-lg border pb-6'>
        {/* Banner */}
        <div className='relative h-40 w-full overflow-hidden lg:h-56'>
          <Image src='/images/banner-user-profile.webp' alt='Profile banner' fill className='object-cover' priority />
        </div>

        <div className='px-6'>
          {/* Avatar + info row */}
          <div className='-mt-10 flex flex-wrap gap-4 sm:items-end sm:justify-between'>
            <div className='flex flex-wrap items-end gap-4'>
              <Avatar className='ring-card size-24 rounded-lg ring-4 after:border-0 sm:size-28'>
                <AvatarImage src='/images/avatars/19.webp' alt={displayName} className='rounded-lg' />
                <AvatarFallback className='rounded-lg text-xl'>{initials}</AvatarFallback>
              </Avatar>
              <div className='mb-1'>
                <h1 className='text-xl font-semibold sm:text-2xl'>{displayName}</h1>
                <ul className='text-muted-foreground mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm'>
                  <li className='flex items-center gap-1'>
                    <RiPaletteLine className='size-4 shrink-0' />
                    UX Designer
                  </li>
                  <li className='flex items-center gap-1'>
                    <RiMapPinLine className='size-4 shrink-0' />
                    Vatican City
                  </li>
                  <li className='flex items-center gap-1'>
                    <RiCalendarLine className='size-4 shrink-0' />
                    Joined April 2021
                  </li>
                </ul>
              </div>
            </div>
            <div className='mb-1'>
              <Button>
                <RiUserFollowLine className='size-4' />
                Connected
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Pill tab nav */}
      <nav className='mt-4 flex gap-1 overflow-x-auto max-sm:justify-center'>
        {tabs.map(tab => (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
              pathname === tab.href
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            {tab.icon}
            <span className='max-sm:hidden'>{tab.title}</span>
          </Link>
        ))}
      </nav>
      {children}
    </div>
  )
}

export default UserHeader
