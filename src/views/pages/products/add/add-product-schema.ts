// Third-party Imports
import { z } from 'zod'

export const addProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  sku: z.string().min(1, 'SKU is required'),
  barcode: z.string().optional(),
  description: z.string().optional(),
  basePrice: z.string().optional(),
  discountedPrice: z.string().optional(),
  chargeTax: z.boolean().default(true),
  inStock: z.boolean().default(true),
  vendor: z.string().optional(),
  category: z.string().optional(),
  collection: z.string().optional(),
  status: z.string().default('Published'),
  tags: z.array(z.string()).default([])
})

export type AddProductSchema = z.infer<typeof addProductSchema>
