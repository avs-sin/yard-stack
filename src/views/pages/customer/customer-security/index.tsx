'use client'

// React Imports
import { useId, useState } from 'react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { RiComputerLine, RiPencilLine, RiSmartphoneLine, RiUserAddLine } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import CustomerTabLayout from '@/views/pages/customer/customer-overview/customer-tab-layout'

const passwordSchema = z
  .object({
    newPassword: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(8, 'Please confirm your password.')
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword']
  })

type PasswordValues = z.infer<typeof passwordSchema>

const otpSchema = z.object({
  phone: z.string().min(7, 'Enter a valid phone number.')
})

type OtpValues = z.infer<typeof otpSchema>

const devices = [
  {
    icon: RiComputerLine,
    iconClass: 'text-info',
    browser: 'Chrome on Windows',
    device: 'HP Spectre 360',
    location: 'Switzerland',
    activity: '10, July 2021 20:07'
  },
  {
    icon: RiSmartphoneLine,
    iconClass: 'text-destructive',
    browser: 'Chrome on iPhone',
    device: 'iPhone 12x',
    location: 'Australia',
    activity: '13, July 2021 10:10'
  },
  {
    icon: RiSmartphoneLine,
    iconClass: 'text-success',
    browser: 'Chrome on Android',
    device: 'Oneplus 9 Pro',
    location: 'Dubai',
    activity: '14, July 2021 15:15'
  },
  {
    icon: RiComputerLine,
    iconClass: 'text-primary',
    browser: 'Chrome on MacOS',
    device: 'Apple iMac',
    location: 'India',
    activity: '16, July 2021 16:17'
  }
]

const CustomerSecurityView = () => {
  const id = useId()

  // States
  const [otpOpen, setOtpOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(true)

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { newPassword: '', confirmPassword: '' }
  })

  const otpForm = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { phone: '' }
  })

  const onPasswordSubmit = () => passwordForm.reset()
  const onOtpSubmit = () => setOtpOpen(false)

  return (
    <CustomerTabLayout activeTab='/customer/security'>
      <div className='space-y-6'>
        {/* Change Password */}
        <Card className='shadow-none'>
          <CardHeader>
            <h5 className='text-foreground text-lg font-medium'>Change Password</h5>
          </CardHeader>
          <CardContent className='space-y-4'>
            {showAlert && (
              <div className='flex items-start justify-between gap-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4'>
                <div>
                  <p className='font-medium text-amber-600'>Ensure that these requirements are met</p>
                  <p className='text-sm text-amber-600/80'>Minimum 8 characters long, uppercase &amp; symbol</p>
                </div>
                <Button variant='ghost' size='icon-sm' onClick={() => setShowAlert(false)} className='shrink-0'>
                  ✕
                </Button>
              </div>
            )}
            <Form {...passwordForm}>
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className='space-y-4'>
                <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                  <FormField
                    control={passwordForm.control}
                    name='newPassword'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-newPassword`}>New Password</FormLabel>
                        <FormControl>
                          <Input id={`${id}-newPassword`} type='password' placeholder='············' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name='confirmPassword'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-confirmPassword`}>Confirm New Password</FormLabel>
                        <FormControl>
                          <Input id={`${id}-confirmPassword`} type='password' placeholder='············' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type='submit'>Change Password</Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Two-Step Verification */}
        <Card className='shadow-none'>
          <CardHeader>
            <h5 className='text-foreground text-lg font-medium'>Two-steps verification</h5>
            <p className='text-muted-foreground text-sm'>Keep your account secure with authentication step.</p>
          </CardHeader>
          <CardContent className='space-y-3'>
            <h6 className='text-foreground font-medium'>SMS</h6>
            <div className='flex items-center gap-4'>
              <Input defaultValue='+1 (609) 972-22-22' readOnly className='max-w-72' />
              <Button variant='ghost' size='icon' onClick={() => setOtpOpen(true)}>
                <RiPencilLine className='size-4' />
              </Button>
              <Button variant='ghost' size='icon'>
                <RiUserAddLine className='size-4' />
              </Button>
            </div>
            <p className='text-muted-foreground text-sm'>
              Two-factor authentication adds an additional layer of security to your account by requiring more than just
              a password to log in. <span className='text-primary cursor-pointer hover:underline'>Learn more.</span>
            </p>
          </CardContent>
        </Card>

        {/* Recent Devices */}
        <Card className='gap-0 shadow-none'>
          <CardHeader className='border-b'>
            <h5 className='text-foreground text-lg font-medium'>Recent Devices</h5>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='pl-6'>Browser</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className='pr-6'>Recent Activity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devices.map(d => (
                <TableRow key={d.device}>
                  <TableCell className='pl-6'>
                    <div className='flex items-center gap-2'>
                      <d.icon className={`size-5 ${d.iconClass}`} />
                      {d.browser}
                    </div>
                  </TableCell>
                  <TableCell>{d.device}</TableCell>
                  <TableCell>{d.location}</TableCell>
                  <TableCell className='text-muted-foreground pr-6'>{d.activity}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      {/* OTP Dialog */}
      <Dialog open={otpOpen} onOpenChange={setOtpOpen}>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>Enable One Time Password</DialogTitle>
            <p className='text-muted-foreground text-sm'>Verify Your Mobile Number for SMS</p>
          </DialogHeader>
          <p className='text-muted-foreground text-sm'>
            Enter your mobile phone number with country code and we will send you a verification code.
          </p>
          <Form {...otpForm}>
            <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className='space-y-4'>
              <FormField
                control={otpForm.control}
                name='phone'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-phone`}>Phone Number</FormLabel>
                    <FormControl>
                      <Input id={`${id}-phone`} type='tel' placeholder='(+1) 202 555 321' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter showCloseButton>
                <Button type='submit'>Send OTP</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </CustomerTabLayout>
  )
}

export default CustomerSecurityView
