'use client'

import Link from 'next/link'

import { RiMore2Line, RiEyeLine, RiPencilLine, RiDeleteBinLine } from '@remixicon/react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { manufacturerRecordHref } from '@/lib/distributor-manufacturers'
import { useVendorStore } from '@/store/vendor-store'

const VendorRowActions = ({
  rowId,
  recordHref
}: {
  rowId: number
  recordHref?: (id: number) => string
}) => {
  const deleteRow = useVendorStore(s => s.deleteRow)
  const href = recordHref?.(rowId) ?? manufacturerRecordHref(rowId)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button size='icon' variant='ghost' aria-label='Row actions' />}>
        <RiMore2Line className='size-4.5' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href={href} />}>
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

export default VendorRowActions
