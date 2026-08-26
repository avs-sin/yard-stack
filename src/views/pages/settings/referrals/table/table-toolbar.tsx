'use client'

// React Imports
import { useEffect } from 'react'

// Third-party Imports
import type { Table } from '@tanstack/react-table'

import { RiSearchLine, RiUploadLine } from '@remixicon/react'
import { useQueryState } from 'nuqs'

// Type Imports
import type { Referral } from '@/types/referral'
import { referralsSearchParams } from '@/lib/search-params/referrals'

// Component Imports
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Store Imports
import { useReferralStore } from '@/store/referral-store'

const PAGE_SIZES = [10, 25, 50, 100]

const STATUS_ITEMS = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'Active' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Inactive', value: 'Inactive' }
]

const EXPORT_OPTIONS = ['Print', 'CSV', 'Excel', 'PDF', 'Copy']

// Props
type Props = {
  table: Table<Referral>
}

const ReferralTableToolbar = ({ table }: Props) => {
  // Store
  const statusFilter = useReferralStore(s => s.statusFilter)
  const setStatusFilter = useReferralStore(s => s.setStatusFilter)

  const [search, setSearch] = useQueryState('search', referralsSearchParams.search)

  useEffect(() => {
    table.getColumn('user')?.setFilterValue(search || undefined)
  }, [search, table])

  return (
    <div className='flex flex-col items-center gap-3 p-6 md:flex-row md:justify-between'>
      <div className='w-full max-w-60 md:w-auto'>
        <Label htmlFor='referral-search' className='sr-only'>
          Search
        </Label>
        <InputGroup>
          <InputGroupAddon>
            <RiSearchLine className='size-4' />
          </InputGroupAddon>
          <InputGroupInput
            id='referral-search'
            placeholder='Search User'
            value={search}
            onChange={e => setSearch(e.target.value || null)}
          />
        </InputGroup>
      </div>

      <div className='flex items-center gap-1.5 sm:gap-3'>
        <Select
          items={PAGE_SIZES.map(s => ({ label: String(s), value: String(s) }))}
          value={String(table.getState().pagination.pageSize)}
          onValueChange={val => val && table.setPageSize(Number(val))}
        >
          <SelectTrigger className='w-20'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {PAGE_SIZES.map(s => (
                <SelectItem key={s} value={String(s)}>
                  {s}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select items={STATUS_ITEMS} value={statusFilter} onValueChange={val => val && setStatusFilter(val)}>
          <SelectTrigger className='w-32'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {STATUS_ITEMS.map(item => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant='secondary' />}>
            <RiUploadLine className='size-4' />
            <span className='max-sm:hidden'>Export</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            {EXPORT_OPTIONS.map(opt => (
              <DropdownMenuItem key={opt}>{opt}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default ReferralTableToolbar
