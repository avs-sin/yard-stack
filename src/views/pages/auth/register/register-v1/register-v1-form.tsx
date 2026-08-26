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

const registerSchema = z
  .object({
    username: z.string().min(2, 'Username must be at least 2 characters.'),
    email: z.string().email('Enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to the privacy policy & terms.')
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword']
  })

type RegisterValues = z.infer<typeof registerSchema>

const RegisterV1Form = () => {
  // States
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false)

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false
    }
  })

  const onSubmit = (data: RegisterValues) => {
    console.log('Register:', data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className='gap-4'>
          <FormField
            control={form.control}
            name='username'
            render={({ field }) => (
              <FormItem className='gap-2'>
                <FormLabel className='leading-5'>Username*</FormLabel>
                <FormControl>
                  <Input type='text' placeholder='Enter your username' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
              <FormItem className='w-full gap-2'>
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
          <FormField
            control={form.control}
            name='agreeToTerms'
            render={({ field }) => (
              <FormItem>
                <Field orientation='horizontal' className='flex items-center gap-2'>
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FieldLabel>
                    <span className='text-muted-foreground'>I agree to</span>{' '}
                    <Link href='#'>privacy policy & terms</Link>
                  </FieldLabel>
                </Field>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className='w-full' type='submit'>
            Sign Up to {themeConfig.templateName}
          </Button>
        </FieldGroup>
      </form>
    </Form>
  )
}

export default RegisterV1Form
