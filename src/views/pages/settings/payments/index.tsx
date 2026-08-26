'use client'

// Third-party Imports
import { RiArrowDownSLine, RiBankCardLine } from '@remixicon/react'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroupItem, RadioGroup } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'

import SettingsLayout from '../settings-layout'

const paymentMethods = [
  { name: 'Visa', type: 'Credit Card', value: 'visa' },
  { name: 'Mastercard', type: 'Debit Card', value: 'mastercard' },
  { name: 'American Express', type: 'Credit Card', value: 'amex' },
  { name: 'JCB', type: 'Debit Card', value: 'jcb' },
  { name: 'Diners Club', type: 'Credit Card', value: 'diners' }
]

const PaymentsView = () => {
  return (
    <SettingsLayout>
      <div className='space-y-6'>
        {/* Card 1: Payment providers */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Payment providers</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <p className='text-muted-foreground text-sm'>
              Providers that enable you to accept payment methods at a rate set by the third-party. An additional fee
              will apply to new orders once you select a plan.
            </p>
            <Dialog>
              <DialogTrigger render={<Button variant='secondary' />}>Choose a provider</DialogTrigger>
              <DialogContent className='max-w-lg'>
                <DialogTitle className='text-center text-2xl font-semibold'>Select payment methods</DialogTitle>
                <p className='text-muted-foreground text-center text-sm'>Supported payment methods</p>
                <RadioGroup defaultValue='amex' className='mt-4 gap-3'>
                  {paymentMethods.map(method => (
                    <Label
                      key={method.value}
                      className='border-input has-data-checked:border-primary has-data-checked:bg-primary/5 flex cursor-pointer items-center justify-between gap-4 rounded-lg border p-4'
                    >
                      <div className='flex items-center gap-4'>
                        <div className='bg-muted flex size-10 shrink-0 items-center justify-center rounded-md'>
                          <RiBankCardLine className='text-muted-foreground size-5' />
                        </div>
                        <div>
                          <p className='text-sm font-medium'>{method.name}</p>
                          <p className='text-muted-foreground text-xs'>{method.type}</p>
                        </div>
                      </div>
                      <RadioGroupItem value={method.value} />
                    </Label>
                  ))}
                </RadioGroup>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Card 2: Supported payment methods */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Supported payment methods</CardTitle>
            <CardDescription>
              Payment methods that are available with one of Vuexy&apos;s approved payment providers.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <p className='text-sm font-medium'>Default</p>
            <div className='bg-muted/50 rounded-lg border p-6'>
              <div className='flex flex-wrap items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <RiBankCardLine className='text-primary size-8' />
                  <span className='text-primary text-lg font-bold'>PayPal</span>
                </div>
                <Button variant='link' className='text-primary h-auto p-0'>
                  Activate PayPal
                </Button>
              </div>
              <Separator className='my-4' />
              <div className='grid grid-cols-3 gap-4'>
                <div className='space-y-1'>
                  <p className='text-muted-foreground text-xs'>Provider</p>
                  <p className='text-sm font-medium'>Paypal</p>
                </div>
                <div className='space-y-1'>
                  <p className='text-muted-foreground text-xs'>Status</p>
                  <Badge className='bg-warning/10 text-warning border-none'>Inactive</Badge>
                </div>
                <div className='space-y-1'>
                  <p className='text-muted-foreground text-xs'>Transaction Fee</p>
                  <p className='text-sm font-medium'>2.99%</p>
                </div>
              </div>
            </div>

            {/* Add payment methods dialog */}
            <Dialog>
              <DialogTrigger render={<Button variant='secondary' />}>Add payment methods</DialogTrigger>
              <DialogContent className='max-w-2xl'>
                <div className='flex items-center gap-4'>
                  <div className='border-input flex size-12 shrink-0 items-center justify-center rounded-lg border'>
                    <RiBankCardLine className='size-6' />
                  </div>
                  <div>
                    <DialogTitle className='text-xl font-semibold'>Add Payment Method</DialogTitle>
                    <p className='text-muted-foreground text-sm'>Add a payment method to active plan</p>
                  </div>
                </div>

                <div className='bg-muted flex items-center justify-center rounded-lg p-8'>
                  <div className='border-input from-primary/80 to-primary relative flex h-36 w-64 flex-col justify-between rounded-xl border bg-linear-to-br p-4 text-white shadow-lg'>
                    <div className='text-xs opacity-80'>Credit Card</div>
                    <div className='font-mono text-lg tracking-widest opacity-60'>•••• •••• •••• ••••</div>
                    <div className='flex items-end justify-between'>
                      <span className='text-xs'>Oliver Pitter</span>
                      <span className='text-xs'>08/28</span>
                    </div>
                  </div>
                </div>

                <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='card-name'>Name on card</Label>
                    <Input id='card-name' placeholder='John Doe' defaultValue='Oliver Pitter' />
                  </div>
                  <div className='space-y-2'>
                    <Label htmlFor='card-expiry'>Expiry</Label>
                    <Input id='card-expiry' placeholder='MM/YY' defaultValue='08/28' />
                  </div>
                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='card-number'>Card Number</Label>
                    <Input id='card-number' placeholder='xxxx xxxx xxxx xxxx' type='number' />
                  </div>
                  <div className='space-y-2'>
                    <Label htmlFor='card-cvv'>CVV</Label>
                    <Input id='card-cvv' placeholder='***' />
                  </div>
                </div>

                <div className='flex justify-end gap-3'>
                  <Button variant='outline'>Cancel</Button>
                  <Button>Add Card Details</Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Card 3: Manual payment methods */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Manual payment methods</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-muted-foreground mb-6 text-sm'>
              Payments that are made outside your online store. When a customer selects a manual payment method, you
              &apos;ll need to approve their order before it can be fulfilled.
            </p>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button />}>
                Add manual payment method
                <RiArrowDownSLine className='ml-1 size-4' />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Create custom payment method</DropdownMenuItem>
                <DropdownMenuItem>Bank deposit</DropdownMenuItem>
                <DropdownMenuItem>Money order</DropdownMenuItem>
                <DropdownMenuItem>Cash on delivery (COD)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
      </div>
    </SettingsLayout>
  )
}

export default PaymentsView
