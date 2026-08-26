'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { RiEyeLine, RiEyeOffLine } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Config Imports
import themeConfig from '@/configs/theme-config'

// Component Imports
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.')
})

type LoginValues = z.infer<typeof loginSchema>

const LoginV2Form = () => {
  // States
  const [isVisible, setIsVisible] = useState(false)

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  })

  const onSubmit = (data: LoginValues) => {
    console.log('Login:', data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className='gap-4'>
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem className='gap-2'>
                <FormLabel className='leading-5'>Email address*</FormLabel>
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
              <FormItem className='w-full gap-2'>
                <FormLabel className='leading-5'>Password*</FormLabel>
                <FormControl>
                  <InputGroup>
                    <InputGroupInput type={isVisible ? 'text' : 'password'} placeholder='••••••••••••••••' {...field} />
                    <InputGroupAddon align='inline-end' className='pr-1.5'>
                      <Button
                        type='button'
                        variant='ghost'
                        size='icon'
                        onClick={() => setIsVisible(prev => !prev)}
                        className='text-muted-foreground rounded-l-none hover:bg-transparent'
                      >
                        {isVisible ? <RiEyeOffLine /> : <RiEyeLine />}
                        <span className='sr-only'>{isVisible ? 'Hide password' : 'Show password'}</span>
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className='flex items-center justify-between gap-y-2'>
            <Field orientation='horizontal' className='flex items-center gap-2'>
              <Checkbox id='rememberMe' />
              <FieldLabel htmlFor='rememberMe' className='text-muted-foreground'>
                Remember Me
              </FieldLabel>
            </Field>
            <Link href='/pages/auth/forgot-password-v2' className='text-base text-nowrap hover:underline'>
              Forgot Password?
            </Link>
          </div>
          <Button className='w-full' type='submit'>
            Sign in to {themeConfig.templateName}
          </Button>
        </FieldGroup>
      </form>
    </Form>
  )
}

export default LoginV2Form
