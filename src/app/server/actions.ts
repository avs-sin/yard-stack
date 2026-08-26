'use server'

// Data Imports
import { categories } from '@/fake-db/categories'
import { coupons } from '@/fake-db/coupons'
import { reviews } from '@/fake-db/reviews'
import { referrals } from '@/fake-db/referrals'
import {
  getCaseflowCustomers,
  getCaseflowOrders,
  getCaseflowProducts,
  getCaseflowVendors
} from '@/app/server/caseflow-actions'

export async function getProducts() {
  return getCaseflowProducts()
}

export async function getCategories() {
  return categories
}

export async function getCoupons() {
  return coupons
}

export async function getOrders() {
  return getCaseflowOrders()
}

export async function getCustomers() {
  return getCaseflowCustomers()
}

export async function getVendors() {
  return getCaseflowVendors()
}

export async function getReviews() {
  return reviews
}

export async function getReferrals() {
  return referrals
}
