'use client'

// Third-party Imports
import { useId } from 'react'

import { RiCloseLine } from '@remixicon/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Component Imports
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'

// Store Imports
import { useCategoryStore } from '@/store/category-store'

const PARENT_CATEGORIES = ['Household', 'Management', 'Electronics', 'Office', 'Automotive'] as const
const STATUSES = ['Active', 'Expired', 'Inactive'] as const

const addCategorySchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  slug: z
    .string()
    .min(1, 'Slug is required.')
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  parentCategory: z.string().optional(),
  status: z.enum(['Active', 'Expired', 'Inactive']),
  description: z.string().optional()
})

type AddCategoryValues = z.infer<typeof addCategorySchema>

const AddCategorySheet = () => {
  const id = useId()
  const { isAddSheetOpen, closeAddSheet } = useCategoryStore()

  const form = useForm<AddCategoryValues>({
    resolver: zodResolver(addCategorySchema),
    defaultValues: {
      title: '',
      slug: '',
      parentCategory: '',
      status: 'Active',
      description: ''
    }
  })

  const onSubmit = (data: AddCategoryValues) => {
    console.log('Category data:', data)
    form.reset()
    closeAddSheet()
  }

  return (
    <Sheet open={isAddSheetOpen} onOpenChange={open => !open && closeAddSheet()}>
      <SheetContent side='right' showCloseButton={false} className='w-full gap-0 p-0 sm:max-w-md'>
        <SheetHeader className='border-b p-4'>
          <div className='flex items-center justify-between'>
            <SheetTitle>Add Category</SheetTitle>
            <SheetClose render={<Button size='icon' variant='ghost' className='size-7' onClick={closeAddSheet} />}>
              <RiCloseLine className='size-4' />
            </SheetClose>
          </div>
        </SheetHeader>
        <div className='overflow-y-auto p-6'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-6'>
              <FormField
                control={form.control}
                name='title'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-title`}>Title</FormLabel>
                    <FormControl>
                      <Input id={`${id}-title`} placeholder='Enter category title' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='slug'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-slug`}>Slug</FormLabel>
                    <FormControl>
                      <Input id={`${id}-slug`} placeholder='Enter slug' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormItem>
                <FormLabel htmlFor='cat-file'>Attachment</FormLabel>
                <Input
                  id='cat-file'
                  type='file'
                  className='text-muted-foreground file:border-input file:text-foreground p-0 pr-3 italic file:mr-3 file:h-full file:border-0 file:border-r file:border-solid file:bg-transparent file:px-3 file:text-sm file:font-medium file:not-italic'
                />
              </FormItem>
              <FormField
                control={form.control}
                name='parentCategory'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-parentCategory`}>Parent Category</FormLabel>
                    <FormControl>
                      <Select
                        items={PARENT_CATEGORIES.map(c => ({ label: c, value: c }))}
                        value={field.value ?? ''}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id={`${id}-parentCategory`} className='w-full'>
                          <SelectValue placeholder='Select Category' />
                        </SelectTrigger>
                        <SelectContent alignItemWithTrigger={false}>
                          <SelectGroup>
                            {PARENT_CATEGORIES.map(c => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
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
                        items={STATUSES.map(s => ({ label: s, value: s }))}
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id={`${id}-status`} className='w-full'>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent alignItemWithTrigger={false}>
                          <SelectGroup>
                            {STATUSES.map(s => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='description'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={`${id}-description`}>Description</FormLabel>
                    <FormControl>
                      <Textarea id={`${id}-description`} placeholder='Write text...' className='min-h-24' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='flex items-center gap-3'>
                <Button type='submit'>Add</Button>
                <Button
                  type='button'
                  variant='destructive'
                  onClick={() => {
                    form.reset()
                    closeAddSheet()
                  }}
                >
                  Discard
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default AddCategorySheet
