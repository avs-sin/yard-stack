'use client'

// Third-party Imports
import { useId } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { RiCalendarLine, RiCloseLine } from '@remixicon/react'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'

// Store Imports
import { useCouponStore } from '@/store/coupon-store'

const addCouponSchema = z.object({
  couponCode: z.string().min(1, 'Coupon code is required.'),
  couponName: z.string().min(1, 'Coupon name is required.'),
  discountValue: z.number().min(1, 'Discount value must be at least 1.').max(100, 'Discount cannot exceed 100%.'),
  maximumDiscount: z.number().min(1, 'Maximum discount must be at least 1.'),
  usageLimit: z.number().min(1, 'Usage limit must be at least 1.'),
  usagePerCustomer: z.number().min(1, 'Usage per customer must be at least 1.'),
  validDate: z.date({ message: 'Valid date is required.' }),
  status: z.enum(['Active', 'Expired', 'Inactive']),
  description: z.string().optional()
})

type AddCouponValues = z.infer<typeof addCouponSchema>

const STATUSES = ['Active', 'Expired', 'Inactive'] as const

const AddCouponSheet = () => {
  const id = useId()
  const { isAddSheetOpen, closeAddSheet } = useCouponStore()

  const form = useForm<AddCouponValues>({
    resolver: zodResolver(addCouponSchema),
    defaultValues: {
      couponCode: '',
      couponName: '',
      status: 'Active',
      description: ''
    }
  })

  const onSubmit = (data: AddCouponValues) => {
    console.log('Coupon data:', data)
    form.reset()
    closeAddSheet()
  }

  return (
    <Sheet open={isAddSheetOpen} onOpenChange={open => !open && closeAddSheet()}>
      <SheetContent side='right' showCloseButton={false} className='w-full gap-0 p-0 sm:max-w-md'>
        <SheetHeader className='border-b p-4'>
          <div className='flex items-center justify-between'>
            <SheetTitle>Add New Coupon</SheetTitle>
            <SheetClose render={<Button size='icon' variant='ghost' className='size-7' onClick={closeAddSheet} />}>
              <RiCloseLine className='size-4' />
            </SheetClose>
          </div>
        </SheetHeader>
        <div className='overflow-y-auto p-6'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-6'>
              <FormField
                control={form.control}
                name='couponCode'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-couponCode`}>Coupon Code</FormLabel>
                    <FormControl>
                      <Input id={`${id}-couponCode`} placeholder='SUMMER2024' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='couponName'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-couponName`}>Coupon Name</FormLabel>
                    <FormControl>
                      <Input id={`${id}-couponName`} placeholder='Welcome Offer' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='discountValue'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-discountValue`}>Discount Value</FormLabel>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput
                          id={`${id}-discountValue`}
                          type='number'
                          placeholder='25'
                          value={field.value ?? ''}
                          onChange={e => field.onChange(e.target.valueAsNumber)}
                        />
                        <InputGroupAddon>%</InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='maximumDiscount'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-maximumDiscount`}>Maximum Discount</FormLabel>
                    <FormControl>
                      <Input
                        id={`${id}-maximumDiscount`}
                        type='number'
                        placeholder='100'
                        value={field.value ?? ''}
                        onChange={e => field.onChange(e.target.valueAsNumber)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='usageLimit'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-usageLimit`}>Usage Limit</FormLabel>
                    <FormControl>
                      <Input
                        id={`${id}-usageLimit`}
                        type='number'
                        placeholder='20'
                        value={field.value ?? ''}
                        onChange={e => field.onChange(e.target.valueAsNumber)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='usagePerCustomer'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-usagePerCustomer`}>Usage Per Customer</FormLabel>
                    <FormControl>
                      <Input
                        id={`${id}-usagePerCustomer`}
                        type='number'
                        placeholder='3'
                        value={field.value ?? ''}
                        onChange={e => field.onChange(e.target.valueAsNumber)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='validDate'
                render={({ field }) => (
                  <FormItem className='flex flex-col'>
                    <FormLabel>Valid Until</FormLabel>
                    <FormControl>
                      <Popover>
                        <PopoverTrigger
                          render={
                            <Button
                              variant='outline'
                              data-empty={!field.value}
                              className='data-[empty=true]:text-muted-foreground w-full justify-start font-normal'
                            />
                          }
                        >
                          <RiCalendarLine />
                          {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        </PopoverTrigger>
                        <PopoverContent className='w-auto p-0' align='start'>
                          <Calendar
                            mode='single'
                            selected={field.value}
                            onSelect={field.onChange}
                            defaultMonth={field.value}
                          />
                        </PopoverContent>
                      </Popover>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='status'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-status`}>Status</FormLabel>
                    <FormControl>
                      <Select
                        items={STATUSES.map(s => ({ label: s, value: s }))}
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id={`${id}-status`} className='w-full'>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent alignItemWithTrigger={false}>
                          <SelectGroup>
                            {STATUSES.map(s => (
                              <SelectItem key={s} value={s}>
                                {s}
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
                name='description'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-description`}>Description</FormLabel>
                    <FormControl>
                      <Textarea id={`${id}-description`} placeholder='Write text...' className='min-h-24' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='flex items-center justify-between gap-4'>
                <Button
                  type='button'
                  variant='secondary'
                  onClick={() => {
                    form.reset()
                    closeAddSheet()
                  }}
                >
                  Cancel
                </Button>
                <Button type='submit'>Save Details</Button>
              </div>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default AddCouponSheet
