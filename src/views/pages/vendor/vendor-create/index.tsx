'use client'

// Third-party Imports
import { useId } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { RiErrorWarningLine, RiUploadLine, RiCloseLine } from '@remixicon/react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Hook Imports
import { useFileUpload, formatBytes } from '@/hooks/use-file-upload'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

const vendorSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  phone: z.string().min(7, 'Phone is required.'),
  email: z.string().email('Enter a valid email.'),
  company: z.string().min(1, 'Company is required.'),
  address: z.string().min(1, 'Address is required.'),
  city: z.string().min(1, 'City is required.'),
  country: z.string().min(1, 'Country is required.'),
  postalCode: z.string().min(1, 'Postal code is required.'),
  about: z.string().optional(),
  storeStatus: z.string().min(1, 'Store status is required.'),
  storeRating: z.string().min(1, 'Rating is required.'),
  featured: z.boolean(),
  verified: z.boolean(),
  catFood: z.boolean(),
  catGrocery: z.boolean(),
  catHealthy: z.boolean(),
  catOrganic: z.boolean()
})

type VendorValues = z.infer<typeof vendorSchema>

const countries = [
  'Australia',
  'Bangladesh',
  'Brazil',
  'Canada',
  'China',
  'France',
  'Germany',
  'India',
  'Indonesia',
  'Japan',
  'Mexico',
  'Philippines',
  'Russian Federation',
  'South Africa',
  'Thailand',
  'Turkey',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States'
]

const ratings = ['5', '4.5', '4', '3.5', '3', '2.5', '2', '1.5', '1']

const categories = [
  { key: 'catFood' as const, label: 'Food & Beverages' },
  { key: 'catGrocery' as const, label: 'Grocery' },
  { key: 'catHealthy' as const, label: 'Healthy Food' },
  { key: 'catOrganic' as const, label: 'Organic' }
]

const VendorCreateView = () => {
  // Hooks
  const id = useId()

  const [
    { files: logoFiles, isDragging, errors: uploadErrors },
    { handleDragEnter, handleDragLeave, handleDragOver, handleDrop, openFileDialog, removeFile, getInputProps }
  ] = useFileUpload({
    maxSize: 2 * 1024 * 1024,
    maxFiles: 1,
    multiple: false,
    accept: 'image/*'
  })

  const form = useForm<VendorValues>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      company: '',
      address: '',
      city: '',
      country: '',
      postalCode: '',
      about: '',
      storeStatus: '',
      storeRating: '4.5',
      featured: false,
      verified: true,
      catFood: true,
      catGrocery: false,
      catHealthy: false,
      catOrganic: false
    }
  })

  const onSubmit = () => {}

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className='grid grid-cols-1 gap-5 xl:grid-cols-3'>
          {/* Main Content */}
          <div className='space-y-5 xl:col-span-2'>
            {/* Basic Information */}
            <Card className='shadow-none'>
              <CardHeader>
                <h5 className='text-foreground text-lg font-medium'>Basic Information</h5>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                  <FormField
                    control={form.control}
                    name='name'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-name`}>Name</FormLabel>
                        <FormControl>
                          <Input id={`${id}-name`} placeholder='Esther Howard' {...field} />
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
                        <FormLabel htmlFor={`${id}-phone`}>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            id={`${id}-phone`}
                            type='tel'
                            placeholder='(583) 8745 8745'
                            maxLength={10}
                            {...field}
                          />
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
                        <FormLabel htmlFor={`${id}-email`}>Email Address</FormLabel>
                        <FormControl>
                          <Input id={`${id}-email`} type='email' placeholder='Email Address' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='company'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-company`}>Company</FormLabel>
                        <FormControl>
                          <Input id={`${id}-company`} placeholder='Company name' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='address'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-address`}>Address</FormLabel>
                        <FormControl>
                          <Input id={`${id}-address`} placeholder='Address' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='city'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-city`}>City</FormLabel>
                        <FormControl>
                          <Input id={`${id}-city`} placeholder='City' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='country'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-country`}>Country</FormLabel>
                        <FormControl>
                          <Select
                            items={countries.map(c => ({ label: c, value: c }))}
                            value={field.value || ''}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger id={`${id}-country`} className='w-full'>
                              <SelectValue placeholder='Select country' />
                            </SelectTrigger>
                            <SelectContent alignItemWithTrigger={false}>
                              <SelectGroup>
                                {countries.map(c => (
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
                    name='postalCode'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor={`${id}-postalCode`}>Postal Code</FormLabel>
                        <FormControl>
                          <Input id={`${id}-postalCode`} placeholder='000000' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className='md:col-span-2'>
                    <FormField
                      control={form.control}
                      name='about'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor={`${id}-about`}>About</FormLabel>
                          <FormControl>
                            <Textarea
                              id={`${id}-about`}
                              rows={6}
                              placeholder='Add description of the vendor'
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

            {/* Vendor Logo */}
            <Card className='shadow-none'>
              <CardHeader>
                <h5 className='text-foreground text-lg font-medium'>Vendor Logo</h5>
              </CardHeader>
              <CardContent className='space-y-4'>
                <input {...getInputProps()} className='sr-only' aria-label='Upload vendor logo' />

                {logoFiles.length === 0 ? (
                  <div
                    role='button'
                    tabIndex={0}
                    onClick={openFileDialog}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    data-dragging={isDragging || undefined}
                    className='border-input data-[dragging=true]:bg-accent/50 flex min-h-40 flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-10 text-center transition-colors'
                  >
                    <RiUploadLine className='text-muted-foreground size-8 stroke-1' />
                    <div>
                      <p className='font-medium'>Drag &amp; drop or click to upload</p>
                      <p className='text-muted-foreground text-sm'>Max 2MB · Images only</p>
                    </div>
                  </div>
                ) : (
                  <div
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    data-dragging={isDragging || undefined}
                    className='data-[dragging=true]:ring-ring overflow-hidden rounded-lg border data-[dragging=true]:ring-2'
                  >
                    <div className='bg-muted/40 flex h-40 items-center justify-center p-4'>
                      <img
                        src={logoFiles[0].preview}
                        alt='Vendor logo preview'
                        className='max-h-full max-w-full object-contain'
                      />
                    </div>
                    <div className='flex items-center justify-between gap-3 border-t px-3 py-2.5'>
                      <div className='min-w-0'>
                        <p className='truncate text-sm font-medium'>{logoFiles[0].file.name}</p>
                        <p className='text-muted-foreground text-xs'>{formatBytes(logoFiles[0].file.size as number)}</p>
                      </div>
                      <div className='flex shrink-0 items-center gap-1'>
                        <Button type='button' variant='secondary' size='sm' onClick={openFileDialog}>
                          Change
                        </Button>
                        <Button
                          type='button'
                          variant='ghost'
                          size='icon'
                          onClick={() => removeFile(logoFiles[0].id)}
                          aria-label='Remove logo'
                        >
                          <RiCloseLine className='size-4' />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {uploadErrors.length > 0 && (
                  <div className='text-destructive flex items-center gap-1 text-xs' role='alert'>
                    <RiErrorWarningLine className='size-3 shrink-0' />
                    <span>{uploadErrors[0]}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className='space-y-6'>
            {/* Store Information */}
            <Card className='shadow-none'>
              <CardHeader>
                <h5 className='text-foreground text-lg font-medium'>Store Information</h5>
              </CardHeader>
              <CardContent className='space-y-4'>
                <FormField
                  control={form.control}
                  name='storeStatus'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-storeStatus`}>Store Status</FormLabel>
                      <FormControl>
                        <Select
                          items={[
                            { label: 'Open', value: 'open' },
                            { label: 'Closed', value: 'closed' },
                            { label: 'Under Maintenance', value: 'maintenance' }
                          ]}
                          value={field.value || ''}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id={`${id}-storeStatus`} className='w-full'>
                            <SelectValue placeholder='Select status' />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              <SelectItem value='open'>Open</SelectItem>
                              <SelectItem value='closed'>Closed</SelectItem>
                              <SelectItem value='maintenance'>Under Maintenance</SelectItem>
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
                  name='storeRating'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={`${id}-storeRating`}>Store Rating</FormLabel>
                      <FormControl>
                        <Select
                          items={ratings.map(r => ({ label: `${r} Stars`, value: r }))}
                          value={field.value || '4.5'}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id={`${id}-storeRating`} className='w-full'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              {ratings.map(r => (
                                <SelectItem key={r} value={r}>
                                  {r} Stars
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
                  name='featured'
                  render={({ field }) => (
                    <FormItem className='flex-row items-center gap-3'>
                      <FormControl>
                        <Checkbox id={`${id}-featured`} checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel htmlFor={`${id}-featured`} className='cursor-pointer font-normal'>
                        Featured Vendor
                      </FormLabel>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name='verified'
                  render={({ field }) => (
                    <FormItem className='flex-row items-center gap-3'>
                      <FormControl>
                        <Checkbox id={`${id}-verified`} checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel htmlFor={`${id}-verified`} className='cursor-pointer font-normal'>
                        Verified Vendor
                      </FormLabel>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Categories */}
            <Card className='shadow-none'>
              <CardHeader>
                <h5 className='text-foreground text-lg font-medium'>Categories</h5>
              </CardHeader>
              <CardContent className='space-y-3'>
                {categories.map(cat => (
                  <FormField
                    key={cat.key}
                    control={form.control}
                    name={cat.key}
                    render={({ field }) => (
                      <FormItem className='flex-row items-center gap-3'>
                        <FormControl>
                          <Checkbox id={`${id}-${field.name}`} checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <FormLabel htmlFor={`${id}-${field.name}`} className='cursor-pointer font-normal'>
                          {cat.label}
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </CardContent>
            </Card>

            <div className='flex items-center justify-end gap-3'>
              <Button type='button' variant='secondary'>
                Cancel
              </Button>
              <Button type='submit'>✓ Create Vendor</Button>
            </div>
          </div>
        </div>
      </form>
    </Form>
  )
}

export default VendorCreateView
