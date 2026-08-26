'use client'

// React Imports
import { useId, useState } from 'react'

// Icon
import { RiBuildingLine, RiHome2Line } from '@remixicon/react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RadioGroupItem, RadioGroup } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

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

// Props
type Props = {
  title: string
  address: string
  cardInfo?: { type: string; number: string }
}

const AddressCard = ({ title, address, cardInfo }: Props) => {
  // Hooks
  const id = useId()

  // States
  const [open, setOpen] = useState(false)

  const form = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      deliveryType: 'office',
      firstName: '',
      lastName: '',
      country: 'uk',
      addressLine1: '45 Roker Terrace',
      addressLine2: 'Latheronwheel',
      city: 'London',
      zipCode: 'KW5 8NW',
      useBillingAddress: false
    }
  })

  const onSubmit = () => {
    setOpen(false)
  }

  return (
    <Card className='shadow-none'>
      <CardHeader className='flex flex-row items-center justify-between'>
        <h5 className='text-foreground text-lg font-medium'>{title}</h5>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button variant='link' className='text-primary h-auto p-0 text-sm' />}>
            Edit
          </DialogTrigger>
          <DialogContent className='sm:max-w-lg'>
            <DialogHeader>
              <DialogTitle>Add New Address</DialogTitle>
              <DialogDescription>Add new address for express delivery</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                <FormField
                  control={form.control}
                  name='deliveryType'
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className='grid grid-cols-2 gap-4'
                        >
                          <div className='border-input has-focus-visible:border-ring has-focus-visible:ring-ring/50 has-data-checked:border-primary/50 relative rounded-md border p-3 shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-3'>
                            <RadioGroupItem value='home' id={`${id}-home`} className='sr-only absolute' />
                            <FormLabel
                              htmlFor={`${id}-home`}
                              className='text-foreground flex cursor-pointer flex-col items-center gap-2 text-center after:absolute after:inset-0'
                            >
                              <RiHome2Line className='size-6' />
                              <span className='font-medium'>Home</span>
                              <span className='text-muted-foreground text-xs font-normal'>
                                Delivery time (9am - 9pm)
                              </span>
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
                              <span className='text-muted-foreground text-xs font-normal'>
                                Delivery time (9am - 5pm)
                              </span>
                            </FormLabel>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className='grid grid-cols-2 gap-4'>
                  <FormField
                    control={form.control}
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
                    control={form.control}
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
                  control={form.control}
                  name='country'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-country`}>Country</FormLabel>
                      <FormControl>
                        <Select
                          items={[
                            { label: 'United States', value: 'us' },
                            { label: 'Canada', value: 'ca' },
                            { label: 'United Kingdom', value: 'uk' },
                            { label: 'Australia', value: 'au' }
                          ]}
                          value={field.value || 'uk'}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id={`${id}-country`} className='w-full'>
                            <SelectValue placeholder='Select Country' />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              <SelectItem value='us'>United States</SelectItem>
                              <SelectItem value='ca'>Canada</SelectItem>
                              <SelectItem value='uk'>United Kingdom</SelectItem>
                              <SelectItem value='au'>Australia</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='addressLine1'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-addressLine1`}>Address Line 1</FormLabel>
                      <FormControl>
                        <Input id={`${id}-addressLine1`} placeholder='12 business road' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='addressLine2'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-addressLine2`}>Address Line 2</FormLabel>
                      <FormControl>
                        <Input id={`${id}-addressLine2`} placeholder='Mall Road' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className='grid grid-cols-2 gap-4'>
                  <FormField
                    control={form.control}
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
                    control={form.control}
                    name='zipCode'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-zipCode`}>Zip Code</FormLabel>
                        <FormControl>
                          <Input id={`${id}-zipCode`} placeholder='000000' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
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
      </CardHeader>
      <CardContent className='space-y-4'>
        <p className='text-muted-foreground text-sm whitespace-pre-line'>{address}</p>
        {cardInfo && (
          <div className='space-y-1'>
            <h5 className='text-foreground font-medium'>{cardInfo.type}</h5>
            <p className='text-muted-foreground text-sm'>Card Number: {cardInfo.number}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default AddressCard
