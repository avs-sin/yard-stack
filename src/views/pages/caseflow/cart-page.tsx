'use client'

import Link from 'next/link'

import { RiDeleteBin6Line } from '@remixicon/react'

import { removeCartLine, updateCartQuantity } from '@/app/server/caseflow-actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatCents } from '@/domain/money'
import type { Cart, Sku } from '@/types/caseflow'

type Props = {
  cart: Cart
  skus: Sku[]
}

const CartPage = ({ cart, skus }: Props) => {
  const rows = cart.lines
    .map(line => {
      const sku = skus.find(item => item.id === line.skuId)

      return sku ? { line, sku } : null
    })
    .filter(Boolean) as { line: Cart['lines'][number]; sku: Sku }[]

  const subtotal = rows.reduce((sum, row) => sum + row.sku.casePriceCents * row.line.caseQuantity, 0)

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between'>
        <div>
          <h5 className='text-lg font-medium'>Cart</h5>
          <p className='text-muted-foreground text-sm'>Quantities are cases, not individual cans.</p>
        </div>
        <Button render={<Link href='/vendor/checkout' />} nativeButton={false} disabled={rows.length === 0}>
          Checkout
        </Button>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className='text-muted-foreground text-sm'>Cart is empty</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Pack</TableHead>
                <TableHead>Case price</TableHead>
                <TableHead>Cases</TableHead>
                <TableHead>Line total</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ line, sku }) => (
                <TableRow key={sku.id}>
                  <TableCell>
                    <div className='flex items-center gap-3'>
                      <div className='bg-muted size-10 rounded-md' />
                      <span className='font-medium'>{sku.productName}</span>
                    </div>
                  </TableCell>
                  <TableCell>{sku.sku}</TableCell>
                  <TableCell>{sku.packConfiguration}</TableCell>
                  <TableCell>{formatCents(sku.casePriceCents)}</TableCell>
                  <TableCell>
                    <input
                      className='border-input w-16 rounded-md border px-2 py-1'
                      type='number'
                      min={1}
                      step={1}
                      value={line.caseQuantity}
                      onChange={event => updateCartQuantity(sku.id, Number(event.target.value))}
                    />
                  </TableCell>
                  <TableCell>{formatCents(sku.casePriceCents * line.caseQuantity)}</TableCell>
                  <TableCell>
                    <Button size='icon' variant='ghost' onClick={() => removeCartLine(sku.id)} aria-label='Remove'>
                      <RiDeleteBin6Line className='size-4' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={5} className='text-right font-medium'>
                  Subtotal
                </TableCell>
                <TableCell className='font-medium'>{formatCents(subtotal)}</TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}

export default CartPage
