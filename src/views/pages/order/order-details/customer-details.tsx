'use client'

// React Imports
import { useId, useState } from 'react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(7, 'Enter a valid phone number.')
})

type ContactValues = z.infer<typeof contactSchema>

const CustomerDetails = () => {
  // States
  const id = useId()
  const [open, setOpen] = useState(false)

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: 'Shamus Tuttle',
      email: 'Shamus889@yahoo.com',
      phone: '+1 (609) 972-22-22'
    }
  })

  const onSubmit = () => {
    setOpen(false)
  }

  return (
    <Card className='shadow-none'>
      <CardHeader>
        <h5 className='text-foreground text-lg font-medium'>Customer Details</h5>
      </CardHeader>
      <CardContent className='space-y-6'>
        <div className='flex items-center gap-3'>
          <Avatar className='size-10'>
            <AvatarImage src='/images/avatars/1.webp' alt='Shamus Tuttle' />
            <AvatarFallback>ST</AvatarFallback>
          </Avatar>
          <div>
            <h6 className='text-foreground font-medium'>Shamus Tuttle</h6>
            <p className='text-muted-foreground text-sm'>Customer ID: #58909</p>
          </div>
        </div>
        <div className='flex items-center gap-3'>
          <div className='bg-success/10 text-success flex size-10 items-center justify-center rounded-full'>
            <svg className='size-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z'
              />
            </svg>
          </div>
          <h6 className='text-foreground font-medium'>12 orders</h6>
        </div>
        <div className='space-y-1'>
          <div className='flex items-center justify-between'>
            <h6 className='text-foreground font-medium'>Contact info</h6>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger render={<Button variant='link' className='text-primary h-auto p-0 text-sm' />}>
                Edit
              </DialogTrigger>
              <DialogContent className='sm:max-w-md'>
                <DialogHeader>
                  <DialogTitle>Edit Contact Info</DialogTitle>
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
                          <FormLabel htmlFor={`${id}-phone`}>Mobile</FormLabel>
                          <FormControl>
                            <Input id={`${id}-phone`} type='tel' placeholder='+1 (000) 000-0000' {...field} />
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
          </div>
          <p className='text-muted-foreground text-sm'>Email: Shamus889@yahoo.com</p>
          <p className='text-muted-foreground text-sm'>Mobile: +1 (609) 972-22-22</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default CustomerDetails
