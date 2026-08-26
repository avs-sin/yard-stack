'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { RiEyeLine, RiEyeOffLine } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Button } from '@/components/ui/button'
import { FieldGroup } from '@/components/ui/field'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

const resetPasswordSchema = z
  .object({
    email: z.string().email('Enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string()
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword']
  })

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>

const ResetPasswordV1Form = () => {
  // States
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false)

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' }
  })

  const onSubmit = (data: ResetPasswordValues) => {
    console.log('Reset password:', data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className='gap-4'>
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='leading-5'>Email Address*</FormLabel>
                <FormControl>
                  <Input type='email' placeholder='Enter your email address' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='leading-5'>New Password*</FormLabel>
                <FormControl>
                  <InputGroup>
                    <InputGroupInput
                      type={isPasswordVisible ? 'text' : 'password'}
                      placeholder='••••••••••••••••'
                      {...field}
                    />
                    <InputGroupAddon align='inline-end' className='pr-1.5'>
                      <Button
                        type='button'
                        variant='ghost'
                        size='icon'
                        onClick={() => setIsPasswordVisible(prev => !prev)}
                        className='text-muted-foreground rounded-l-none hover:bg-transparent'
                      >
                        {isPasswordVisible ? <RiEyeOffLine /> : <RiEyeLine />}
                        <span className='sr-only'>{isPasswordVisible ? 'Hide password' : 'Show password'}</span>
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='confirmPassword'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='leading-5'>Confirm Password*</FormLabel>
                <FormControl>
                  <InputGroup>
                    <InputGroupInput
                      type={isConfirmPasswordVisible ? 'text' : 'password'}
                      placeholder='••••••••••••••••'
                      {...field}
                    />
                    <InputGroupAddon align='inline-end' className='pr-1.5'>
                      <Button
                        type='button'
                        variant='ghost'
                        size='icon'
                        onClick={() => setIsConfirmPasswordVisible(prev => !prev)}
                        className='text-muted-foreground rounded-l-none hover:bg-transparent'
                      >
                        {isConfirmPasswordVisible ? <RiEyeOffLine /> : <RiEyeLine />}
                        <span className='sr-only'>{isConfirmPasswordVisible ? 'Hide password' : 'Show password'}</span>
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className='w-full' type='submit'>
            Set New Password
          </Button>
        </FieldGroup>
      </form>
    </Form>
  )
}

export default ResetPasswordV1Form
