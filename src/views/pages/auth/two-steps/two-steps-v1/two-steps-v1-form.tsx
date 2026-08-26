'use client'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Config Imports
import themeConfig from '@/configs/theme-config'

// Component Imports
import { Button } from '@/components/ui/button'
import { FieldGroup } from '@/components/ui/field'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'

const twoStepsSchema = z.object({
  otp: z.string().length(6, 'Please enter the complete 6-digit code.')
})

type TwoStepsValues = z.infer<typeof twoStepsSchema>

const TwoStepsV1Form = () => {
  const form = useForm<TwoStepsValues>({
    resolver: zodResolver(twoStepsSchema),
    defaultValues: { otp: '' }
  })

  const onSubmit = (data: TwoStepsValues) => {
    console.log('Two-step code:', data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className='gap-4'>
          <FormField
            control={form.control}
            name='otp'
            render={({ field }) => (
              <FormItem className='gap-4'>
                <div className='flex items-center justify-between gap-1'>
                  <FormLabel className='text-base'>Code*</FormLabel>
                  <span className='text-base font-medium'>Use a recovery code</span>
                </div>
                <FormControl>
                  <InputOTP maxLength={6} value={field.value} onChange={field.onChange}>
                    <InputOTPGroup className='w-full justify-center gap-4 *:data-[slot=input-otp-slot]:rounded-lg *:data-[slot=input-otp-slot]:border'>
                      <InputOTPSlot index={0} className='input-size-lg' />
                      <InputOTPSlot index={1} className='input-size-lg' />
                      <InputOTPSlot index={2} className='input-size-lg' />
                      <InputOTPSlot index={3} className='input-size-lg' />
                      <InputOTPSlot index={4} className='input-size-lg' />
                      <InputOTPSlot index={5} className='input-size-lg' />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button size='lg' className='w-full' type='submit'>
            Sign in to {themeConfig.templateName}
          </Button>
        </FieldGroup>
      </form>
    </Form>
  )
}

export default TwoStepsV1Form
