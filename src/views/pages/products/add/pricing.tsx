'use client'

// React Imports
import { useId } from 'react'

// Third-party Imports
import { useFormContext } from 'react-hook-form'

// Component Imports
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

import type { AddProductSchema } from './add-product-schema'

const Pricing = () => {
  const id = useId()
  const form = useFormContext<AddProductSchema>()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pricing</CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        <FormField
          control={form.control}
          name='basePrice'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={`${id}-basePrice`}>Base Price</FormLabel>
              <FormControl>
                <Input id={`${id}-basePrice`} type='number' placeholder='Price' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='discountedPrice'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={`${id}-discountedPrice`}>Discounted Price</FormLabel>
              <FormControl>
                <Input id={`${id}-discountedPrice`} type='number' placeholder='Discounted Price' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='chargeTax'
          render={({ field }) => (
            <FormItem className='flex flex-row items-center gap-2 space-y-0'>
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} id='charge-tax' />
              </FormControl>
              <Label htmlFor='charge-tax'>Charge tax on this product</Label>
            </FormItem>
          )}
        />
        <Separator />
        <FormField
          control={form.control}
          name='inStock'
          render={({ field }) => (
            <FormItem className='flex flex-row items-center justify-between space-y-0'>
              <Label>In stock</Label>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}

export default Pricing
