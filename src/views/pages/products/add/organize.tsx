'use client'

// Third-party Imports
import { useId } from 'react'

import { useFormContext } from 'react-hook-form'

import { RiAddLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import type { AddProductSchema } from './add-product-schema'

const Organize = () => {
  const id = useId()
  const form = useFormContext<AddProductSchema>()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Organize</CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        <FormField
          control={form.control}
          name='vendor'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={`${id}-vendor`}>Manufacturer</FormLabel>
              <Select
                items={[{ label: 'Ghost Energy', value: 'ghost-energy' }]}
                value={field.value ?? ''}
                onValueChange={field.onChange}
              >
                <FormControl>
                  <SelectTrigger id={`${id}-vendor`} className='w-full'>
                    <SelectValue placeholder='Ghost Energy' />
                  </SelectTrigger>
                </FormControl>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    <SelectItem value='ghost-energy'>Ghost Energy</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='category'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={`${id}-category`}>Category</FormLabel>
              <div className='flex w-full gap-2'>
                <Select
                  items={[{ label: 'Energy Drinks', value: 'Energy Drinks' }]}
                  value={field.value ?? ''}
                  onValueChange={field.onChange}
                >
                  <FormControl className='w-full'>
                    <SelectTrigger id={`${id}-category`} className='w-full flex-1'>
                      <SelectValue placeholder='Select Category' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      <SelectItem value='Energy Drinks'>Energy Drinks</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Button type='button' variant='secondary' size='icon'>
                  <RiAddLine className='size-4' />
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='collection'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={`${id}-collection`}>Collection</FormLabel>
              <Select
                items={[
                  { label: 'RTD Energy', value: 'rtd-energy' },
                  { label: '24-pack', value: '24-pack' },
                  { label: 'Single', value: 'single' }
                ]}
                value={field.value ?? ''}
                onValueChange={field.onChange}
              >
                <FormControl>
                  <SelectTrigger id={`${id}-collection`} className='w-full'>
                    <SelectValue placeholder='Select Collection' />
                  </SelectTrigger>
                </FormControl>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    <SelectItem value='rtd-energy'>RTD Energy</SelectItem>
                    <SelectItem value='24-pack'>24-pack</SelectItem>
                    <SelectItem value='single'>Single</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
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
              <Select
                items={['Published', 'Scheduled', 'Inactive'].map(s => ({ label: s, value: s }))}
                value={field.value ?? 'Published'}
                onValueChange={field.onChange}
              >
                <FormControl>
                  <SelectTrigger id={`${id}-status`} className='w-full'>
                    <SelectValue placeholder='Select Status' />
                  </SelectTrigger>
                </FormControl>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    <SelectItem value='Published'>Published</SelectItem>
                    <SelectItem value='Scheduled'>Scheduled</SelectItem>
                    <SelectItem value='Inactive'>Inactive</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}

export default Organize
