'use client'

// React Imports
import { useId } from 'react'

// Third-party Imports
import { useFormContext } from 'react-hook-form'

// Component Imports
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

import type { AddProductSchema } from './add-product-schema'

const ProductInformation = () => {
  const id = useId()
  const form = useFormContext<AddProductSchema>()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='grid gap-6 md:grid-cols-2'>
          <div className='col-span-2'>
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-name`}>Name</FormLabel>
                  <FormControl>
                    <Input id={`${id}-name`} placeholder='Tropical Mango' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name='sku'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={`${id}-sku`}>SKU</FormLabel>
                <FormControl>
                    <Input id={`${id}-sku`} placeholder='FG-RTD-ENGY-TM8.4-24PK' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='barcode'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={`${id}-barcode`}>Barcode</FormLabel>
                <FormControl>
                  <Input id={`${id}-barcode`} placeholder='0123-4567' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className='col-span-2'>
            <FormField
              control={form.control}
              name='description'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor={`${id}-description`}>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      id={`${id}-description`}
                      placeholder='Ghost Energy RTD energy drink sold by the case'
                      className='min-h-28'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProductInformation
