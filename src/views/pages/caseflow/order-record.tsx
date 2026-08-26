'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineHeading,
  TimelineItem,
  TimelineLine
} from '@/components/ui/timeline'
import { formatCents } from '@/domain/money'
import { formatLocation } from '@/fake-db/caseflow/adapters'
import { updateShippingStatus } from '@/app/server/caseflow-actions'
import AddressCard from '@/views/pages/order/order-details/address-card'
import type { Location, ShippingStatus, TrackingEvent, VendorOrder } from '@/types/caseflow'

type Props = {
  order: VendorOrder
  location?: Location
  tracking: TrackingEvent[]
  hidePayment?: boolean
  title?: string
  canUpdateShipping?: boolean
}

const shippingFlow: ShippingStatus[] = ['Pending', 'Dispatched', 'Out for Delivery', 'Delivered']

const OrderRecord = ({
  order,
  location,
  tracking,
  hidePayment,
  title = 'Order',
  canUpdateShipping
}: Props) => {
  const address = location ? formatLocation(location) : 'Not provided'

  return (
    <div className='space-y-6'>
      <div className='mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center'>
        <div className='space-y-1'>
          <div className='flex flex-wrap items-center gap-2'>
            <h5 className='text-foreground text-lg font-medium'>
              {title} #{order.orderNumber}
            </h5>
            {!hidePayment && (
              <Badge className='border-none bg-green-600/10 text-green-600'>{order.paymentStatus}</Badge>
            )}
            <Badge className='border-none bg-blue-600/10 text-blue-600'>{order.shippingStatus}</Badge>
          </div>
          <p className='text-muted-foreground text-sm'>{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        {canUpdateShipping && (
          <div className='flex flex-wrap gap-2'>
            {shippingFlow.map(status => (
              <Button
                key={status}
                size='sm'
                variant={order.shippingStatus === status ? 'default' : 'outline'}
                onClick={() => updateShippingStatus(order.id, status)}
              >
                {status}
              </Button>
            ))}
          </div>
        )}
      </div>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-2'>
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Order details</h5>
            </CardHeader>
            <CardContent className='p-0'>
              <Table>
                <TableHeader>
                  <TableRow className='border-t *:first:pl-6 *:last:pr-6'>
                    <TableHead>Product</TableHead>
                    <TableHead>Case price</TableHead>
                    <TableHead>Cases</TableHead>
                    <TableHead>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.lines.map(line => (
                    <TableRow key={line.sku} className='*:first:pl-6 *:last:pr-6'>
                      <TableCell>
                        <div className='text-foreground font-medium'>{line.productName}</div>
                        <div className='text-muted-foreground text-sm'>
                          {line.sku} · {line.packConfiguration} · {line.unitSize}
                        </div>
                      </TableCell>
                      <TableCell>{formatCents(line.casePriceCents)}</TableCell>
                      <TableCell>{line.caseQuantity}</TableCell>
                      <TableCell>{formatCents(line.lineTotalCents)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className='flex justify-end pt-4'>
              <ul className='grid grid-cols-2 gap-x-8 gap-y-2 text-sm'>
                <li className='text-muted-foreground'>Subtotal:</li>
                <li className='font-medium'>{formatCents(order.subtotalCents)}</li>
                <li className='text-muted-foreground'>Shipping:</li>
                <li className='font-medium'>{formatCents(order.shippingCents)}</li>
                <li className='text-muted-foreground'>Tax:</li>
                <li className='font-medium'>{formatCents(order.taxCents)}</li>
                <li className='text-muted-foreground'>Total:</li>
                <li className='font-medium'>{formatCents(order.totalCents)}</li>
              </ul>
            </CardFooter>
          </Card>
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Shipping activity</h5>
              <p className='text-muted-foreground text-sm'>Sample tracking data</p>
            </CardHeader>
            <CardContent>
              <Timeline>
                {tracking.map((activity, index) => {
                  const isLast = index === tracking.length - 1

                  return (
                    <TimelineItem key={activity.id} status='done' className='gap-x-0'>
                      <TimelineDot
                        status='custom'
                        className='bg-primary/20 flex size-4.5 shrink-0 items-center justify-center rounded-full'
                      >
                        <span className='bg-primary size-3 rounded-full' />
                      </TimelineDot>
                      {!isLast && <TimelineLine done className='bg-muted min-h-8' />}
                      <TimelineHeading className='text-foreground flex w-full items-center justify-between pt-2.5 pb-1 pl-4 text-sm font-medium text-wrap'>
                        <span>{activity.label}</span>
                        <span className='text-muted-foreground pl-2 text-xs font-normal text-nowrap'>
                          {new Date(activity.at).toLocaleString()}
                        </span>
                      </TimelineHeading>
                      <TimelineContent className='flex flex-col gap-1 pb-3 pl-4'>
                        <span className='text-muted-foreground text-sm'>{activity.status}</span>
                      </TimelineContent>
                    </TimelineItem>
                  )
                })}
              </Timeline>
            </CardContent>
          </Card>
        </div>
        <div className='space-y-6'>
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Customer Details</h5>
            </CardHeader>
            <CardContent className='space-y-2'>
              <h6 className='text-foreground font-medium'>{order.retailerName}</h6>
              <p className='text-muted-foreground text-sm'>Email: {order.retailerEmail}</p>
              {!hidePayment && (
                <p className='text-muted-foreground text-sm'>Payment method: {order.paymentMethod}</p>
              )}
            </CardContent>
          </Card>
          <AddressCard title='Shipping Address' address={address} />
          {!hidePayment && <AddressCard title='Billing address' address={address} />}
        </div>
      </div>
    </div>
  )
}

export default OrderRecord
