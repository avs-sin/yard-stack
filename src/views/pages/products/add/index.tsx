'use client'

// Next Imports
import { useRouter } from 'next/navigation'

// Third-party Imports
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

// Component Imports
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'

import { useCaseflowSession } from '@/contexts/caseflow-session-context'

import { addProductSchema, type AddProductSchema } from './add-product-schema'
import Inventory from './inventory'
import Organize from './organize'
import Pricing from './pricing'
import ProductImage from './product-image'
import ProductInformation from './product-information'

const ProductAddView = () => {
  // Hooks
  const router = useRouter()
  const { session } = useCaseflowSession()

  const form = useForm<AddProductSchema>({
    resolver: zodResolver(addProductSchema) as never,
    defaultValues: {
      name: '',
      sku: '',
      barcode: '',
      description: '',
      basePrice: '',
      discountedPrice: '',
      chargeTax: false,
      inStock: true,
      vendor: 'ghost-energy',
      category: 'Energy Drinks',
      collection: 'rtd-energy',
      status: 'Published',
      tags: []
    }
  })

  const onSubmit = (data: AddProductSchema) => {
    console.log('Product data:', data)
    router.push(session?.role === 'manufacturer' ? '/manufacturer/products' : '/distributor/products')
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit as never)}>
        <div className='mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center'>
          <div className='space-y-1'>
            <h4 className='text-foreground text-2xl font-medium'>Add a Ghost Energy SKU</h4>
            <p className='text-muted-foreground'>Manufacturer is Ghost Energy. Keep the existing RTD energy catalog small.</p>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button type='button' variant='secondary' onClick={() => router.back()}>
              Discard
            </Button>
            <Button type='button' variant='secondary'>
              Save draft
            </Button>
            <Button type='submit'>Publish product</Button>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
          <div className='space-y-6 lg:col-span-2'>
            <ProductInformation />
            <ProductImage />
            <Inventory />
          </div>
          <div className='space-y-6'>
            <Pricing />
            <Organize />
          </div>
        </div>
      </form>
    </Form>
  )
}

export default ProductAddView
