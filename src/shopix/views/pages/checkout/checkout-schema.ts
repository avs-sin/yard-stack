// Third-party Imports
import { z } from 'zod'

export const checkoutSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  phone: z.string().min(6, 'Enter a valid phone number'),
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
  zip: z.string().min(3, 'Enter a valid zip code'),
  deliverySpeed: z.enum(['standard', 'express', 'basic']),
  paymentMethod: z.enum(['debit', 'credit', 'cod', 'gift']),
  cardNumber: z.string().optional(),
  cardName: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional()
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>

export const countryItems = [
  { label: 'United States', value: 'us' },
  { label: 'Canada', value: 'ca' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Australia', value: 'au' },
  { label: 'India', value: 'in' }
]

export const deliveryOptions = [
  { value: 'standard', title: 'Warehouse cut-off', subtitle: 'Friday restock from Union City', price: 'Quote' },
  { value: 'express', title: 'Will-call', subtitle: 'Pickup after confirmation', price: 'Quote' },
  { value: 'basic', title: 'Partner delivery', subtitle: 'Route to Tuscan Cove when scheduled', price: 'Quote' }
] as const

export const paymentOptions = [
  { value: 'debit', title: 'Net 15', subtitle: 'Approved accounts. No card charge here.' },
  { value: 'credit', title: 'Net 30', subtitle: 'Approved accounts. No card charge here.' },
  { value: 'cod', title: 'Request quote', subtitle: 'Next Wave confirms case price before any invoice.' },
  { value: 'gift', title: 'On account', subtitle: 'Use an existing Next Wave trade account.' }
] as const
