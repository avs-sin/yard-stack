'use client'

// React Imports
import { useId, useState } from 'react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { RiArrowDownSLine, RiBuildingLine, RiHome2Line } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RadioGroupItem, RadioGroup } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'

import CustomerTabLayout from '@/views/pages/customer/customer-overview/customer-tab-layout'

const addressSchema = z.object({
  deliveryType: z.enum(['home', 'office']),
  firstName: z.string().min(1, 'First name is required.'),
  lastName: z.string().min(1, 'Last name is required.'),
  country: z.string().min(1, 'Country is required.'),
  addressLine1: z.string().min(1, 'Address is required.'),
  addressLine2: z.string().optional(),
  city: z.string().min(1, 'City is required.'),
  zipCode: z.string().min(1, 'Zip code is required.'),
  useBillingAddress: z.boolean()
})

type AddressValues = z.infer<typeof addressSchema>

const paymentSchema = z.object({
  cardNumber: z.string().min(16, 'Enter a valid card number.').max(19),
  name: z.string().min(2, 'Name is required.'),
  expiry: z.string().min(5, 'Enter a valid expiry date.'),
  cvv: z.string().min(3, 'Enter a valid CVV.')
})

type PaymentValues = z.infer<typeof paymentSchema>

const addresses = [
  {
    id: 'home',
    label: 'Home',
    sublabel: '23 Shatinon Mekalan',
    isDefault: true,
    detail: 'Violet Mendoza\n23 Shatinon Mekalan,\nMelbourne, VIC 3000,\nLondon UK'
  },
  {
    id: 'office',
    label: 'Office',
    sublabel: '45 Roker Terrace',
    isDefault: false,
    detail: 'Violet Mendoza\n45 Roker Terrace,\nLatheronwheel,\nKW5 8NW,\nLondon UK'
  },
  {
    id: 'family',
    label: 'Family',
    sublabel: '512 Water Plant',
    isDefault: false,
    detail: 'Violet Mendoza\n512 Water Plant,\nMelbourne, NY 10036,\nNew York, United States'
  }
]

const countries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France']

function AddressAccordion() {
  // States
  const [open, setOpen] = useState<string | null>('home')

  return (
    <div className='divide-border divide-y'>
      {addresses.map(addr => (
        <Collapsible key={addr.id} open={open === addr.id} onOpenChange={v => setOpen(v ? addr.id : null)}>
          <CollapsibleTrigger className='flex w-full items-center gap-4 py-3 text-start'>
            <RiArrowDownSLine
              className={`size-5 shrink-0 transition-transform duration-200 ${open === addr.id ? 'rotate-180' : ''}`}
            />
            <span className='flex flex-wrap items-center gap-2'>
              <span className='text-foreground'>{addr.label}</span>
              {addr.isDefault && (
                <Badge className='border-none bg-green-600/10 text-green-600 max-sm:hidden'>Default Address</Badge>
              )}
              <span className='text-muted-foreground w-full text-sm'>{addr.sublabel}</span>
            </span>
          </CollapsibleTrigger>
          <CollapsibleContent className='pb-4 pl-14'>
            <p className='text-muted-foreground text-sm whitespace-pre-line'>{addr.detail}</p>
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  )
}

function PaymentAccordion() {
  // States
  const [open, setOpen] = useState<string | null>('mastercard')

  return (
    <div className='divide-border divide-y'>
      <Collapsible open={open === 'mastercard'} onOpenChange={v => setOpen(v ? 'mastercard' : null)}>
        <CollapsibleTrigger className='flex w-full items-center gap-4 py-3 text-start'>
          <RiArrowDownSLine
            className={`size-5 shrink-0 transition-transform duration-200 ${open === 'mastercard' ? 'rotate-180' : ''}`}
          />
          <div className='relative flex size-8 shrink-0 items-center'>
            <div className='size-5 rounded-full bg-red-500 opacity-90' />
            <div className='-ml-2.5 size-5 rounded-full bg-amber-400 opacity-90' />
          </div>
          <span className='*:max-sm:block'>
            <span className='text-foreground'>Mastercard</span>
            <span className='text-muted-foreground text-sm sm:ml-2'>Expires Apr 2028</span>
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className='pb-4 pl-14'>
          <div className='grid gap-6 md:grid-cols-2'>
            <ul className='grid gap-1 text-sm md:grid-cols-3'>
              <li className='text-muted-foreground'>Name:</li>
              <li className='col-span-2 font-medium'>Violet Mendoza</li>
              <li className='text-muted-foreground'>Number:</li>
              <li className='col-span-2 font-medium'>**** 4487</li>
              <li className='text-muted-foreground'>Expires:</li>
              <li className='col-span-2 font-medium'>04/2028</li>
              <li className='text-muted-foreground'>Type:</li>
              <li className='col-span-2 font-medium'>Visa credit card</li>
              <li className='text-muted-foreground'>Issuer:</li>
              <li className='col-span-2 font-medium'>VICBANK</li>
            </ul>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

const CustomerBillingView = () => {
  // Hooks
  const id = useId()

  // States
  const [addressOpen, setAddressOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)

  const addressForm = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      deliveryType: 'home',
      firstName: '',
      lastName: '',
      country: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      zipCode: '',
      useBillingAddress: false
    }
  })

  const paymentForm = useForm<PaymentValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { cardNumber: '', name: '', expiry: '', cvv: '' }
  })

  return (
    <CustomerTabLayout activeTab='/customer/billing'>
      <div className='space-y-6'>
        {/* Address Book */}
        <Card className='shadow-none'>
          <CardHeader className='flex flex-col justify-between gap-4 md:flex-row md:items-center'>
            <h5 className='text-foreground text-lg font-medium'>Address Book</h5>
            <Button variant='secondary' size='sm' onClick={() => setAddressOpen(true)}>
              Add new address
            </Button>
          </CardHeader>
          <CardContent>
            <AddressAccordion />
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className='shadow-none'>
          <CardHeader className='flex flex-col justify-between gap-4 md:flex-row md:items-center'>
            <h5 className='text-foreground text-lg font-medium'>Payment Methods</h5>
            <Button variant='secondary' size='sm' onClick={() => setPaymentOpen(true)}>
              Add payment methods
            </Button>
          </CardHeader>
          <CardContent>
            <PaymentAccordion />
          </CardContent>
        </Card>
      </div>

      {/* Add New Address Dialog */}
      <Dialog open={addressOpen} onOpenChange={setAddressOpen}>
        <DialogContent className='sm:max-w-lg'>
          <DialogHeader>
            <DialogTitle>Add New Address</DialogTitle>
            <DialogDescription>Add new address for express delivery</DialogDescription>
          </DialogHeader>
          <Form {...addressForm}>
            <form onSubmit={addressForm.handleSubmit(() => setAddressOpen(false))} className='space-y-4'>
              <FormField
                control={addressForm.control}
                name='deliveryType'
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <RadioGroup value={field.value} onValueChange={field.onChange} className='grid grid-cols-2 gap-4'>
                        <div className='border-input has-focus-visible:border-ring has-focus-visible:ring-ring/50 has-data-checked:border-primary/50 relative rounded-md border p-3 shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-3'>
                          <RadioGroupItem value='home' id={`${id}-home`} className='sr-only absolute' />
                          <FormLabel
                            htmlFor={`${id}-home`}
                            className='text-foreground flex cursor-pointer flex-col items-center gap-2 text-center after:absolute after:inset-0'
                          >
                            <RiHome2Line className='size-6' />
                            <span className='font-medium'>Home</span>
                            <span className='text-muted-foreground text-xs font-normal'>Delivery time (9am - 9pm)</span>
                          </FormLabel>
                        </div>
                        <div className='border-input has-focus-visible:border-ring has-focus-visible:ring-ring/50 has-data-checked:border-primary/50 relative rounded-md border p-3 shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-3'>
                          <RadioGroupItem value='office' id={`${id}-office`} className='sr-only absolute' />
                          <FormLabel
                            htmlFor={`${id}-office`}
                            className='text-foreground flex cursor-pointer flex-col items-center gap-2 text-center after:absolute after:inset-0'
                          >
                            <RiBuildingLine className='size-6' />
                            <span className='font-medium'>Office</span>
                            <span className='text-muted-foreground text-xs font-normal'>Delivery time (9am - 5pm)</span>
                          </FormLabel>
                        </div>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className='grid grid-cols-2 gap-4'>
                <FormField
                  control={addressForm.control}
                  name='firstName'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-firstName`}>First Name</FormLabel>
                      <FormControl>
                        <Input id={`${id}-firstName`} placeholder='John' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addressForm.control}
                  name='lastName'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-lastName`}>Last Name</FormLabel>
                      <FormControl>
                        <Input id={`${id}-lastName`} placeholder='Doe' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={addressForm.control}
                name='country'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-country`}>Country</FormLabel>
                    <FormControl>
                      <Select
                        items={countries.map(c => ({ label: c, value: c }))}
                        value={field.value || ''}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id={`${id}-country`} className='w-full'>
                          <SelectValue placeholder='Select Country' />
                        </SelectTrigger>
                        <SelectContent alignItemWithTrigger={false}>
                          <SelectGroup>
                            {countries.map(c => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={addressForm.control}
                name='addressLine1'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-addressLine1`}>Address Line 1</FormLabel>
                    <FormControl>
                      <Input id={`${id}-addressLine1`} placeholder='45 Roker Terrace' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='grid grid-cols-2 gap-4'>
                <FormField
                  control={addressForm.control}
                  name='city'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-city`}>City</FormLabel>
                      <FormControl>
                        <Input id={`${id}-city`} placeholder='London' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addressForm.control}
                  name='zipCode'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-zipCode`}>Zip Code</FormLabel>
                      <FormControl>
                        <Input id={`${id}-zipCode`} placeholder='KW5 8NW' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={addressForm.control}
                name='useBillingAddress'
                render={({ field }) => (
                  <FormItem className='flex-row items-center gap-2'>
                    <FormControl>
                      <Checkbox id={`${id}-billing`} checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel htmlFor={`${id}-billing`} className='cursor-pointer font-normal'>
                      Use as a billing address?
                    </FormLabel>
                  </FormItem>
                )}
              />
              <DialogFooter showCloseButton>
                <Button type='submit'>Submit</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Add Payment Method Dialog */}
      <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
          </DialogHeader>
          <Form {...paymentForm}>
            <form onSubmit={paymentForm.handleSubmit(() => setPaymentOpen(false))} className='space-y-4'>
              <FormField
                control={paymentForm.control}
                name='cardNumber'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-cardNumber`}>Card Number</FormLabel>
                    <FormControl>
                      <Input id={`${id}-cardNumber`} placeholder='1234 5678 9012 3456' maxLength={19} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={paymentForm.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-cardName`}>Name on Card</FormLabel>
                    <FormControl>
                      <Input id={`${id}-cardName`} placeholder='John Doe' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='grid grid-cols-2 gap-4'>
                <FormField
                  control={paymentForm.control}
                  name='expiry'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-expiry`}>Expiry Date</FormLabel>
                      <FormControl>
                        <Input id={`${id}-expiry`} placeholder='MM/YY' maxLength={5} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={paymentForm.control}
                  name='cvv'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-cvv`}>CVV</FormLabel>
                      <FormControl>
                        <Input id={`${id}-cvv`} type='password' placeholder='···' maxLength={4} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Separator />
              <DialogFooter showCloseButton>
                <Button type='submit'>Save Card</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </CustomerTabLayout>
  )
}

export default CustomerBillingView
