'use client'

// Third-party Imports
import { RiMore2Line, RiEyeLine, RiPencilLine, RiDeleteBinLine, RiShoppingCartLine } from '@remixicon/react'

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

// Store Imports
import { useProductStore } from '@/store/product-store'
import { addSkuToCart } from '@/app/server/caseflow-actions'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'

const ProductRowActions = ({ rowId, skuCode }: { rowId: string | number; skuCode?: number | string }) => {
  const deleteRow = useProductStore(s => s.deleteRow)
  const { session, skus } = useCaseflowSession()
  const sku = skus.find(item => item.sku === String(skuCode))

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button size='icon' variant='ghost' aria-label='Row actions' />}>
        <RiMore2Line className='size-4.5' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuGroup>
          {session?.role === 'vendor' && sku && (
            <DropdownMenuItem onClick={() => addSkuToCart(sku.id)}>
              <RiShoppingCartLine className='mr-2 size-4' />
              Add to cart
            </DropdownMenuItem>
          )}
          <DropdownMenuItem>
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

export default ProductRowActions
