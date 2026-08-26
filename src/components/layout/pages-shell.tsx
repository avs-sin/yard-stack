'use client'

import type { ReactNode } from 'react'

import { RiPieChartLine } from '@remixicon/react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import DynamicBreadcrumb from '@/components/layout/dynamic-breadcrumb'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { useSettings } from '@/hooks/use-settings'
import { cn } from '@/lib/utils'
import RoleSwitcher from '@/views/pages/caseflow/role-switcher'

export type BannerStat = {
  label: string
  value: string
}

type Props = {
  children: ReactNode
  title: string
  subtitle: string
  stats: BannerStat[]
}

const PagesShell = ({ children, title, subtitle, stats }: Props) => {
  const { settings } = useSettings()

  return (
    <div className='bg-muted flex h-full min-h-dvh w-full min-w-0 flex-col'>
      <Header />
      <main className='before:bg-primary relative z-1 size-full flex-1 before:absolute before:inset-x-0 before:top-0 before:-z-1 before:h-105'>
        <div className={cn('mx-auto h-full px-4 pb-6 sm:px-6', settings.layout === 'compact' ? 'max-w-384' : 'w-full')}>
          <div className='text-primary-foreground border-b-primary-foreground/20 flex flex-col gap-3 border-b py-4 sm:flex-row sm:items-center sm:justify-between'>
            <DynamicBreadcrumb />
            <RoleSwitcher />
          </div>
          <div className='text-primary-foreground flex flex-wrap items-center justify-between gap-4 py-6'>
            <div className='flex min-w-0 items-center gap-2'>
              <Avatar size='lg' className='rounded-sm after:rounded-[inherit] after:border-0'>
                <AvatarFallback className='bg-primary-foreground text-primary rounded-md'>
                  <RiPieChartLine className='size-5' />
                </AvatarFallback>
              </Avatar>
              <div className='flex min-w-0 flex-col items-start'>
                <p className='font-medium'>{title}</p>
                <p className='text-sm'>{subtitle}</p>
              </div>
            </div>
            <div className='flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-10'>
              {stats.map(stat => (
                <div key={stat.label} className='flex flex-col items-center'>
                  <p className='font-medium'>{stat.value}</p>
                  <p className='text-sm'>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default PagesShell
