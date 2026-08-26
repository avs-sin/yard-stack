'use client'

import type { ReactElement } from 'react'

import Link from 'next/link'

import { RiDeleteBin6Line } from '@remixicon/react'

import { removeCartLine, updateCartQuantity } from '@/app/server/caseflow-actions'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { formatCents } from '@/domain/money'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'

type Props = {
  trigger: ReactElement
}

const quantityItems = Array.from({ length: 10 }, (_, i) => ({ label: String(i + 1), value: String(i + 1) }))

const CaseflowCartDropdown = ({ trigger }: Props) => {
  const { cart, skus } = useCaseflowSession()
  const lines = cart?.lines ?? []

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent className='flex w-xs flex-col gap-3 p-3 sm:w-100' align='end'>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='text-muted-foreground flex items-center justify-between p-0 text-base font-normal'>
            <span>My Cart ({lines.length})</span>
            <Link href='/vendor/cart' className='text-foreground font-medium'>
              View All
            </Link>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        {lines.length === 0 ? (
          <p className='text-muted-foreground text-sm'>Cart is empty</p>
        ) : (
          lines.map(line => {
            const sku = skus.find(item => item.id === line.skuId)

            if (!sku) return null

            return (
              <DropdownMenuItem
                key={line.skuId}
                closeOnClick={false}
                className='flex-col items-start gap-2 border px-3 py-2.5 text-base focus:bg-transparent'
              >
                <div className='flex w-full items-start justify-between gap-3'>
                  <div>
                    <p className='font-semibold'>{sku.productName}</p>
                    <p className='text-muted-foreground text-xs'>
                      {sku.sku} · {sku.packConfiguration}
                    </p>
                    <p className='text-sm'>{formatCents(sku.casePriceCents)} / case</p>
                  </div>
                  <Button size='icon' variant='ghost' onClick={() => removeCartLine(line.skuId)} aria-label='Remove'>
                    <RiDeleteBin6Line className='size-4' />
                  </Button>
                </div>
                <Select
                  items={quantityItems}
                  value={String(line.caseQuantity)}
                  onValueChange={value => value && updateCartQuantity(line.skuId, Number(value))}
                >
                  <SelectTrigger className='w-24'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {quantityItems.map(item => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </DropdownMenuItem>
            )
          })
        )}
        <Button render={<Link href='/vendor/checkout' />} nativeButton={false} className='w-full'>
          Checkout
        </Button>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CaseflowCartDropdown
