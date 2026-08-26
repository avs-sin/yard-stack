'use client'

// React Imports
import { useEffect } from 'react'

// Third-party Imports
import type { Table } from '@tanstack/react-table'

import { RiAddLine, RiSearchLine } from '@remixicon/react'
import { useQueryState } from 'nuqs'

// Component Imports
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Store Imports
import { useCouponStore } from '@/store/coupon-store'

// Type Imports
import type { Coupon } from '@/types/coupon'
import { couponsSearchParams } from '@/lib/search-params/coupons'

// Props
type Props = {
  table: Table<Coupon>
}

const CouponTableToolbar = ({ table }: Props) => {
  const openAddSheet = useCouponStore(s => s.openAddSheet)
  const [search, setSearch] = useQueryState('search', couponsSearchParams.search)

  useEffect(() => {
    table.getColumn('coupon_code')?.setFilterValue(search || undefined)
  }, [search, table])

  return (
    <div className='flex items-center gap-4 px-6 pb-6 max-sm:flex-col'>
      <div className='w-full max-w-60 sm:w-auto'>
        <Label htmlFor='coupon-search' className='sr-only'>
          Search
        </Label>
        <InputGroup>
          <InputGroupAddon>
            <RiSearchLine className='size-4' />
          </InputGroupAddon>
          <InputGroupInput
            id='coupon-search'
            placeholder='Search coupon'
            value={search}
            onChange={e => setSearch(e.target.value || null)}
          />
        </InputGroup>
      </div>
      <div className='flex flex-1 items-center justify-end gap-4'>
        <Select
          items={[5, 10, 25, 50].map(s => ({ label: String(s), value: String(s) }))}
          value={String(table.getState().pagination.pageSize)}
          onValueChange={val => val && table.setPageSize(Number(val))}
        >
          <SelectTrigger className='w-20'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {[5, 10, 25, 50].map(s => (
                <SelectItem key={s} value={String(s)}>
                  {s}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button onClick={openAddSheet}>
          <RiAddLine className='size-4' />
          <span className='max-sm:hidden'>Add Coupon</span>
        </Button>
      </div>
    </div>
  )
}

export default CouponTableToolbar
