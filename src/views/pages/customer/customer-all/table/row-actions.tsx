'use client'

import Link from 'next/link'

// Third-party Imports
import { RiMore2Line, RiEyeLine, RiPencilLine, RiDeleteBinLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import { vendorAccountHref } from '@/lib/distributor-vendors'

// Store Imports
import { useCustomerStore } from '@/store/customer-store'

const CustomerRowActions = ({ rowId, customerId }: { rowId: number; customerId: number }) => {
  const deleteRow = useCustomerStore(s => s.deleteRow)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button size='icon' variant='ghost' aria-label='Row actions' />}>
        <RiMore2Line className='size-4.5' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href={vendorAccountHref(customerId)} />}>
            <RiEyeLine className='mr-2 size-4' />
            View
          </DropdownMenuItem>
          <DropdownMenuItem>
            <RiPencilLine className='mr-2 size-4' />
            Edit
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant='destructive' onClick={() => deleteRow(rowId)}>
          <RiDeleteBinLine className='mr-2 size-4' />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CustomerRowActions
