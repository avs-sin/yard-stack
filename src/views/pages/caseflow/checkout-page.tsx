'use client'

import { useState } from 'react'

import { useRouter } from 'next/navigation'

import { placeVendorOrder } from '@/app/server/caseflow-actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { calculateOrderTotals } from '@/domain/pricing'
import { formatCents } from '@/domain/money'
import { formatLocation } from '@/fake-db/caseflow/adapters'
import type { Cart, CheckoutConfig, Company, Location, Sku } from '@/types/caseflow'

type Props = {
  retailer: Company
  cart: Cart
  skus: Sku[]
  location: Location
  checkout: CheckoutConfig
}

const CheckoutPage = ({ retailer, cart, skus, location, checkout }: Props) => {
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState('Sample card (fixture)')
  const [message, setMessage] = useState<string | null>(null)

  const lines = cart.lines
    .map(line => {
      const sku = skus.find(item => item.id === line.skuId)

      return sku ? { sku, caseQuantity: line.caseQuantity } : null
    })
    .filter(Boolean) as { sku: Sku; caseQuantity: number }[]

  const preview = lines.length ? calculateOrderTotals(lines, checkout) : null

  const onPlaceOrder = async () => {
    const result = await placeVendorOrder(paymentMethod, location.id)

    if (!result.ok) {
      setMessage(result.message)

      return
    }

    router.push(`/vendor/orders/${result.orderNumber}`)
    router.refresh()
  }

  return (
    <div className='grid gap-6 lg:grid-cols-3'>
      <Card className='lg:col-span-2'>
        <CardHeader>
          <h5 className='text-lg font-medium'>Checkout</h5>
          <p className='text-muted-foreground text-sm'>
            Local fixture payment only. Totals are calculated on the server when you place the order.
          </p>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div>
            <p className='font-medium'>{retailer.name}</p>
            <p className='text-muted-foreground text-sm'>{retailer.email}</p>
          </div>
          <div>
            <p className='mb-1 font-medium'>Delivery location</p>
            <p className='text-muted-foreground text-sm whitespace-pre-line'>{formatLocation(location)}</p>
          </div>
          <div className='space-y-2'>
            <Label>Payment method</Label>
            <Select
              items={[{ label: 'Sample card (fixture)', value: 'Sample card (fixture)' }]}
              value={paymentMethod}
              onValueChange={value => value && setPaymentMethod(value)}
            >
              <SelectTrigger className='max-w-sm'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value='Sample card (fixture)'>Sample card (fixture)</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Cases</TableHead>
                <TableHead>Case price</TableHead>
                <TableHead>Line total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lines.map(({ sku, caseQuantity }) => (
                <TableRow key={sku.id}>
                  <TableCell>
                    {sku.productName}
                    <div className='text-muted-foreground text-xs'>{sku.packConfiguration}</div>
                  </TableCell>
                  <TableCell>{sku.sku}</TableCell>
                  <TableCell>{caseQuantity}</TableCell>
                  <TableCell>{formatCents(sku.casePriceCents)}</TableCell>
                  <TableCell>{formatCents(sku.casePriceCents * caseQuantity)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h5 className='text-lg font-medium'>Order summary</h5>
        </CardHeader>
        <CardContent className='space-y-3'>
          <div className='flex justify-between text-sm'>
            <span>Subtotal</span>
            <span>{formatCents(preview?.subtotalCents ?? 0)}</span>
          </div>
          <div className='flex justify-between text-sm'>
            <span>Shipping</span>
            <span>{formatCents(preview?.shippingCents ?? 0)}</span>
          </div>
          <div className='flex justify-between text-sm'>
            <span>Tax</span>
            <span>{formatCents(preview?.taxCents ?? 0)}</span>
          </div>
          <div className='flex justify-between font-medium'>
            <span>Total</span>
            <span>{formatCents(preview?.totalCents ?? 0)}</span>
          </div>
          {message && <p className='text-destructive text-sm'>{message}</p>}
          <Button className='w-full' onClick={onPlaceOrder} disabled={lines.length === 0}>
            Place Order
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default CheckoutPage
