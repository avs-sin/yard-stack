'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'

import { setCaseflowRole } from '@/app/server/caseflow-actions'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import type { CaseflowRole } from '@/types/caseflow'

const roles: { role: CaseflowRole; label: string }[] = [
  { role: 'distributor', label: 'Distributor' },
  { role: 'vendor', label: 'Vendor' },
  { role: 'manufacturer', label: 'Manufacturer' },
  { role: 'store', label: 'Store' }
]

const RoleSwitcher = () => {
  const router = useRouter()
  const { session } = useCaseflowSession()
  const [pending, startTransition] = useTransition()
  const currentRole = session?.role ?? 'distributor'

  const onSelect = (next: string | number | null) => {
    if (typeof next !== 'string' || next === currentRole) {
      return
    }

    startTransition(async () => {
      const href = await setCaseflowRole(next as CaseflowRole)

      router.push(href)
      router.refresh()
    })
  }

  return (
    <Tabs value={currentRole} onValueChange={onSelect} className='gap-0'>
      <TabsList
        aria-label='Switch portal'
        className='bg-primary-foreground/15 h-8 w-full min-w-0 sm:w-fit'
      >
        {roles.map(item => (
          <TabsTrigger
            key={item.role}
            value={item.role}
            disabled={pending}
            className='text-primary-foreground/80 hover:text-primary-foreground data-active:bg-primary-foreground data-active:text-primary px-2.5 text-xs sm:px-3 sm:text-sm'
          >
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

export default RoleSwitcher
