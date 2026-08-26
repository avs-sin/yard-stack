'use client'

// React Imports
import { useId, useState } from 'react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { RiShoppingCartLine } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { getCustomerAccountSummary } from '@/fake-db/caseflow/dashboard-fixtures'
import { VENDOR_COMPANY_EMAIL, VENDOR_COMPANY_NAME } from '@/lib/caseflow-brand'

const account = getCustomerAccountSummary()

const editSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Enter a valid email.'),
  phone: z.string().min(7, 'Enter a valid phone number.'),
  country: z.string().min(1, 'Country is required.'),
  status: z.enum(['Active', 'Inactive'])
})

type EditValues = z.infer<typeof editSchema>

const CustomerProfile = () => {
  const id = useId()

  // States
  const [open, setOpen] = useState(false)

  const form = useForm<EditValues>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      name: VENDOR_COMPANY_NAME,
      email: VENDOR_COMPANY_EMAIL,
      phone: '(123) 456-7890',
      country: 'USA',
      status: 'Active'
    }
  })

  const onSubmit = () => setOpen(false)

  return (
    <Card className='shadow-none'>
      <CardContent className='pt-12'>
        <div className='space-y-4 text-center'>
          <Avatar className='mx-auto size-28 rounded-xl after:border-0'>
            <AvatarImage src='/images/avatars/1.webp' alt={VENDOR_COMPANY_NAME} className='rounded-[inherit]' />
            <AvatarFallback className='rounded-xl text-xl'>TC</AvatarFallback>
          </Avatar>
          <div>
            <h5 className='text-foreground text-lg font-medium'>{VENDOR_COMPANY_NAME}</h5>
            <span className='text-muted-foreground text-sm'>Customer ID #{account.customerId}</span>
          </div>
        </div>

        <div className='my-6 flex justify-around'>
          <div className='flex items-center gap-3'>
            <div className='bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg'>
              <RiShoppingCartLine className='size-5' />
            </div>
            <div>
              <h5 className='text-foreground text-lg font-medium'>{account.orderCount}</h5>
              <span className='text-muted-foreground text-sm'>Orders</span>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg'>
              <span className='text-sm font-bold'>$</span>
            </div>
            <div>
              <h5 className='text-foreground text-lg font-medium'>{account.totalSpent}</h5>
              <span className='text-muted-foreground text-sm'>Spent</span>
            </div>
          </div>
        </div>

        <h5 className='text-foreground text-lg font-medium'>Details</h5>
        <Separator className='my-4' />
        <ul className='space-y-2 text-sm'>
          <li>
            <span className='text-foreground font-medium'>Username: </span>
            <span className='text-muted-foreground'>tuscan.cove</span>
          </li>
          <li>
            <span className='text-foreground font-medium'>Email: </span>
            <span className='text-muted-foreground'>{VENDOR_COMPANY_EMAIL}</span>
          </li>
          <li className='flex items-center gap-2'>
            <span className='text-foreground font-medium'>Status: </span>
            <Badge className='border-none bg-green-600/10 text-green-600'>Active</Badge>
          </li>
          <li>
            <span className='text-foreground font-medium'>Contact: </span>
            <span className='text-muted-foreground'>(123) 456-7890</span>
          </li>
          <li>
            <span className='text-foreground font-medium'>Country: </span>
            <span className='text-muted-foreground'>USA</span>
          </li>
        </ul>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className='mt-6 w-full' />}>Edit Details</DialogTrigger>
          <DialogContent className='sm:max-w-lg'>
            <DialogHeader>
              <DialogTitle>Edit Customer Details</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-name`}>Full Name</FormLabel>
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
                        <Input id={`${id}-email`} type='email' placeholder='name@example.com' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name='phone'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-phone`}>Phone</FormLabel>
                      <FormControl>
                        <Input id={`${id}-phone`} type='tel' placeholder='(123) 456-7890' {...field} />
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
                        <Input id={`${id}-country`} placeholder='USA' {...field} />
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
                          items={[
                            { label: 'Active', value: 'Active' },
                            { label: 'Inactive', value: 'Inactive' }
                          ]}
                          value={field.value || 'Active'}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id={`${id}-status`} className='w-full'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              <SelectItem value='Active'>Active</SelectItem>
                              <SelectItem value='Inactive'>Inactive</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter showCloseButton>
                  <Button type='submit'>Save Details</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

export default CustomerProfile
