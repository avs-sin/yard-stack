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
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { getOrderRecordHref } from '@/lib/order-href'
import { useOrderStore } from '@/store/order-store'
import type { Order } from '@/types/order'

const OrderRowActions = ({ rowId, order }: { rowId: number; order: Order['order'] }) => {
  const deleteRow = useOrderStore(s => s.deleteRow)
  const { session } = useCaseflowSession()
  const href = getOrderRecordHref(session?.role, order)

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

export default OrderRowActions
