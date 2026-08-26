'use client'

// React Imports
import { useId, useState } from 'react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { RiAddLine } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'

const addCustomerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Enter a valid email address.'),
  mobile: z.string().min(7, 'Enter a valid phone number.'),
  addressLine1: z.string().min(1, 'Address is required.'),
  addressLine2: z.string().optional(),
  town: z.string().min(1, 'Town is required.'),
  state: z.string().optional(),
  postCode: z.string().min(1, 'Post code is required.'),
  country: z.string().min(1, 'Country is required.'),
  useBillingAddress: z.boolean()
})

type AddCustomerValues = z.infer<typeof addCustomerSchema>

const countries = [
  'Australia',
  'Bangladesh',
  'Belarus',
  'Brazil',
  'Canada',
  'China',
  'France',
  'Germany',
  'India',
  'Indonesia',
  'Israel',
  'Italy',
  'Japan',
  'Korea, Republic of',
  'Mexico',
  'Philippines',
  'Russian Federation',
  'South Africa',
  'Thailand',
  'Turkey',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States'
]

const AddCustomerSheet = () => {
  // Accessibility
  const id = useId()

  // States
  const [open, setOpen] = useState(false)

  const form = useForm<AddCustomerValues>({
    resolver: zodResolver(addCustomerSchema),
    defaultValues: {
      name: '',
      email: '',
      mobile: '',
      addressLine1: '',
      addressLine2: '',
      town: '',
      state: '',
      postCode: '',
      country: '',
      useBillingAddress: true
    }
  })

  const onSubmit = () => {
    form.reset()
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button />}>
        <RiAddLine className='size-4' />
        <span className='max-sm:hidden'>Add Customer</span>
      </SheetTrigger>
      <SheetContent side='right' className='w-full overflow-y-auto sm:max-w-md'>
        <SheetHeader className='border-b pb-4'>
          <SheetTitle>Add New Customer</SheetTitle>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 p-4'>
            <h6 className='text-foreground font-medium'>Basic Information</h6>
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-name`}>Name</FormLabel>
                  <FormControl>
                    <Input id={`${id}-name`} placeholder='John Doe' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-email`}>Email</FormLabel>
                  <FormControl>
                    <Input id={`${id}-email`} type='email' placeholder='john.doe@example.com' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='mobile'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-mobile`}>Mobile</FormLabel>
                  <FormControl>
                    <Input id={`${id}-mobile`} type='tel' placeholder='+(123) 456-7890' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <h6 className='text-foreground font-medium'>Shipping Information</h6>
            <FormField
              control={form.control}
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
            <FormField
              control={form.control}
              name='addressLine2'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-addressLine2`}>Address Line 2</FormLabel>
                  <FormControl>
                    <Input id={`${id}-addressLine2`} placeholder='' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='town'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-town`}>Town</FormLabel>
                  <FormControl>
                    <Input id={`${id}-town`} placeholder='New York' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='state'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-state`}>State / Province</FormLabel>
                  <FormControl>
                    <Input id={`${id}-state`} placeholder='Southern tip' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='postCode'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-postCode`}>Post Code</FormLabel>
                  <FormControl>
                    <Input id={`${id}-postCode`} placeholder='734990' maxLength={8} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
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
              control={form.control}
              name='useBillingAddress'
              render={({ field }) => (
                <FormItem className='flex flex-row items-center justify-between'>
                  <div>
                    <FormLabel htmlFor={`${id}-useBillingAddress`} className='text-foreground font-medium'>
                      Use as a billing address?
                    </FormLabel>
                    <p className='text-muted-foreground text-sm'>If you need more info, please check budget.</p>
                  </div>
                  <FormControl>
                    <Switch id={`${id}-useBillingAddress`} checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
            <div className='flex gap-3'>
              <Button type='submit'>Add</Button>
              <Button
                type='button'
                variant='secondary'
                onClick={() => {
                  form.reset()
                  setOpen(false)
                }}
              >
                Discard
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}

export default AddCustomerSheet
