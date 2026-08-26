'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { RiBarChart2Line, RiGroupLine, RiShoppingBagLine, RiStoreLine } from '@remixicon/react'

import { setCaseflowRole } from '@/app/server/caseflow-actions'
import { Button } from '@/components/ui/button'
import type { CaseflowRole } from '@/types/caseflow'

const portals: { role: CaseflowRole; title: string; company: string; hrefHint: string; icon: typeof RiBarChart2Line }[] =
  [
    {
      role: 'distributor',
      title: 'Distributor',
      company: 'Next Wave Beverage',
      hrefHint: 'Orders and Ghost catalog',
      icon: RiBarChart2Line
    },
    {
      role: 'vendor',
      title: 'Vendor',
      company: 'Tuscan Cove',
      hrefHint: 'Catalog, cart, and restocks',
      icon: RiGroupLine
    },
    {
      role: 'manufacturer',
      title: 'Manufacturer',
      company: 'Ghost Energy',
      hrefHint: 'SKUs and purchase orders',
      icon: RiStoreLine
    },
    {
      role: 'store',
      title: 'Store',
      company: 'Next Wave shop',
      hrefHint: 'Shop SKUs and account orders',
      icon: RiShoppingBagLine
    }
  ]

const PortalPicker = () => {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const openPortal = (role: CaseflowRole) => {
    startTransition(async () => {
      const href = await setCaseflowRole(role)

      router.push(href)
      router.refresh()
    })
  }

  return (
    <div className='grid gap-4 sm:grid-cols-2'>
      {portals.map(portal => {
        const Icon = portal.icon

        return (
          <Button
            key={portal.role}
            variant='outline'
            disabled={pending}
            onClick={() => openPortal(portal.role)}
            className='bg-card h-auto flex-col items-start gap-3 rounded-xl p-5 text-left whitespace-normal'
          >
            <span className='bg-primary/10 text-primary flex size-10 items-center justify-center rounded-md'>
              <Icon className='size-5' />
            </span>
            <span className='flex flex-col gap-1'>
              <span className='text-base font-semibold'>{portal.title}</span>
              <span className='text-foreground text-sm'>{portal.company}</span>
              <span className='text-muted-foreground text-sm'>{portal.hrefHint}</span>
            </span>
          </Button>
        )
      })}
    </div>
  )
}

export default PortalPicker
