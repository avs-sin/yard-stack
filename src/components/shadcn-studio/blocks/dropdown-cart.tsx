'use client'

import type { ReactElement } from 'react'
import { Badge } from '@/components/ui/badge'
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
import { Separator } from '@/components/ui/separator'
import { RiTruckLine, RiStarFill, RiHeartFill, RiDeleteBinLine } from "@remixicon/react"

type CartLine = {
  skuId?: string
  companySrc: string
  companyName: string
  freeShipping: boolean
  discount: number
  productSrc: string
  productName: string
  oldPrice: number
  price: number
  color: string
  size: string
  rating: number
  quantity: number
}

type Props = {
  trigger: ReactElement
  defaultOpen?: boolean
  align?: 'start' | 'center' | 'end'
  data: CartLine[]
  viewAllHref?: string
  checkoutHref?: string
  onQuantityChange?: (skuId: string, quantity: number) => void
  onRemove?: (skuId: string) => void
}

const quantityItems = Array.from({ length: 10 }, (_, i) => ({
  label: String(i + 1),
  value: String(i + 1)
}))

const CartDropdown = ({
  defaultOpen,
  align,
  trigger,
  data,
  viewAllHref = '/store/cart',
  checkoutHref = '/store/checkout',
  onQuantityChange,
  onRemove
}: Props) => {
  const itemCount = data.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent className='flex w-xs flex-col gap-3 p-3 sm:w-100' align={align || 'end'}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='text-muted-foreground flex items-center justify-between p-0 text-base font-normal'>
            <span>My Cart ({itemCount})</span>
            <a href={viewAllHref} className='text-foreground font-medium'>
              View All
            </a>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        {data.length === 0 ? (
          <p className='text-muted-foreground px-1 py-6 text-center text-sm'>Your cart is empty</p>
        ) : (
          data.map(item => (
            <DropdownMenuItem
              key={item.skuId ?? item.productName}
              closeOnClick={false}
              className='flex-col items-start gap-0 border px-3 py-2.5 text-base focus:bg-transparent not-data-[variant=destructive]:focus:**:text-[revert-rule]'
            >
              <div className='flex w-full flex-wrap items-center justify-between gap-2'>
                <div className='flex items-center gap-3'>
                  <img src={item.companySrc} alt={item.companyName} className='size-8 rounded-full object-cover' />
                  <span className='font-semibold'>{item.companyName}</span>
                </div>
                <div className='flex items-center gap-2'>
                  {item.freeShipping && (
                    <Badge className='rounded-sm bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400'>
                      <RiTruckLine className='size-3 *:text-green-600 dark:*:text-green-400' />
                      Free Shipping
                    </Badge>
                  )}
                  {item.discount > 0 && (
                    <Badge className='rounded-sm bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400'>
                      {`Disc. ${item.discount}%`}
                    </Badge>
                  )}
                </div>
              </div>
              <Separator className='my-3' />
              <div className='flex w-full gap-4'>
                <img src={item.productSrc} alt={item.productName} className='size-15 rounded-md object-contain' />
                <div className='flex flex-1 flex-col items-start gap-1'>
                  <p className='font-medium'>{item.productName}</p>
                  <div className='flex items-center gap-2.5'>
                    {item.oldPrice !== item.price && (
                      <div className='text-muted-foreground text-sm line-through'>{`$${item.oldPrice}`}</div>
                    )}
                    <div className='font-medium'>{`$${item.price}`}</div>
                  </div>
                  <div className='flex items-center gap-1'>
                    <div className='text-muted-foreground'>{`${item.color}: ${item.size}`}</div>
                    {item.rating > 0 && (
                      <>
                        <RiStarFill className='fill-amber-600 text-amber-600 *:text-amber-600 dark:fill-amber-400 dark:text-amber-400 dark:*:text-amber-400' />
                        <div className='text-muted-foreground font-medium'>{item.rating.toFixed(1)}</div>
                      </>
                    )}
                  </div>
                  <Select
                    items={quantityItems}
                    value={item.quantity.toString()}
                    defaultValue={item.quantity.toString()}
                    onValueChange={(value: string | null) => {
                      if (item.skuId && value) onQuantityChange?.(item.skuId, Number(value))
                    }}
                  >
                    <SelectTrigger className='[&>svg]:*:text-muted-foreground h-7! w-15'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {quantityItems.map(q => (
                          <SelectItem key={q.value} value={q.value}>
                            {q.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                <div className='flex flex-col gap-2.5'>
                  <Button variant='outline' size='icon-sm'>
                    <RiHeartFill
                    />
                  </Button>
                  <Button
                    variant='outline'
                    size='icon-sm'
                    onClick={() => {
                      if (item.skuId) onRemove?.(item.skuId)
                    }}
                  >
                    <RiDeleteBinLine
                    />
                  </Button>
                </div>
              </div>
            </DropdownMenuItem>
          ))
        )}
        <div className='grid grid-cols-2 gap-4'>
          <Button size='lg' variant='outline' className='w-full' render={<a href={viewAllHref} />} nativeButton={false}>
            View cart
          </Button>
          <Button size='lg' className='w-full' render={<a href={checkoutHref} />} nativeButton={false}>
            Buy Now
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CartDropdown
