'use client'

// Third-party Imports
import type { Table } from '@tanstack/react-table'

import { RiSearchLine } from '@remixicon/react'

// Component Imports
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import type { CustomerOrder } from './orders-table'

// Props
type Props = { table: Table<CustomerOrder> }

const OrdersTableToolbar = ({ table }: Props) => {
  return (
    <div className='flex items-center justify-between gap-4 p-6 max-sm:flex-col'>
      <h5 className='text-foreground text-lg font-medium'>Orders placed</h5>
      <div className='flex flex-wrap items-center gap-3 max-sm:justify-center'>
        <Select
          items={[5, 10, 25].map(s => ({ label: String(s), value: String(s) }))}
          value={String(table.getState().pagination.pageSize)}
          onValueChange={val => val && table.setPageSize(Number(val))}
        >
          <SelectTrigger className='w-20'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {[5, 10, 25].map(s => (
                <SelectItem key={s} value={String(s)}>
                  {s}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <div className='w-48'>
          <Label htmlFor='orders-search' className='sr-only'>
            Search
          </Label>
          <InputGroup>
            <InputGroupAddon>
              <RiSearchLine className='size-4' />
            </InputGroupAddon>
            <InputGroupInput
              id='orders-search'
              placeholder='Search order'
              value={(table.getColumn('order')?.getFilterValue() as string) ?? ''}
              onChange={e => table.getColumn('order')?.setFilterValue(e.target.value)}
            />
          </InputGroup>
        </div>
      </div>
    </div>
  )
}

export default OrdersTableToolbar
