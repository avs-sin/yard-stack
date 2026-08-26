'use server'

import { getStorefrontSkus } from '@/app/server/storefront-actions'
import { skuToShopixProduct } from '@/lib/storefront-catalog'
import { selectProductsByIds } from '@/shopix/utils/product-utils'
import { db as categorySeed } from '@/shopix/fake-db/categories'
import { db as brandSeed } from '@/shopix/fake-db/brands'
import { getStorefrontOrders } from '@/app/server/storefront-actions'
import { db as orderDetailGroups } from '@/shopix/fake-db/order-details'
import { db as announcements } from '@/shopix/fake-db/announcement'
import { db as heroLayoutProducts } from '@/shopix/fake-db/hero-layout'
import { db as helpTopics } from '@/shopix/fake-db/help-topics'
import { db as helpFaqs } from '@/shopix/fake-db/help-faq'
import { db as faqCategories } from '@/shopix/fake-db/faq-categories'
import type { Product } from '@/shopix/types/product'

async function getShopixCatalog(): Promise<Product[]> {
  const skus = await getStorefrontSkus()

  return skus.map(skuToShopixProduct)
}

export const getProducts = async () => {
  return getShopixCatalog()
}

export const getProductById = async (id: string) => {
  const products = await getShopixCatalog()

  return products.find(product => product.id === id) ?? null
}

export const getSampleProduct = async () => {
  const products = await getShopixCatalog()

  return products.find(product => product.isAvailable) ?? products[0]
}

export const getProductIds = async () => {
  const products = await getShopixCatalog()

  return products.map(product => product.id)
}

export const getProductsByIds = async (ids: string[]): Promise<Product[]> => {
  return selectProductsByIds(await getShopixCatalog(), ids)
}

export const getDeals = async () => {
  const products = await getShopixCatalog()

  return products.filter(product => product.isAvailable)
}

export const getNewArrivals = async () => {
  const products = await getShopixCatalog()

  return [...products].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
}

export const getProductsByCategory = async (category: string) => {
  const products = await getShopixCatalog()

  return products.filter(product => product.category === category)
}

export const getDefaultWishlistIds = async () => {
  return [] as string[]
}

export const getCategories = async () => {
  return categorySeed
}

export const getBrands = async () => {
  return brandSeed
}

export const getHomeData = async () => {
  const products = await getShopixCatalog()
  const orderable = products.filter(product => product.isAvailable)
  const incoming = products.filter(product => product.isNew)

  return {
    categories: categorySeed,
    brands: brandSeed,
    dealsOfTheDay: orderable,
    newArrivals: incoming.length > 0 ? incoming : orderable.slice(0, 3),
    popularProducts: orderable
  }
}

export const getAnnouncements = async () => {
  return announcements
}

export const getHeroLayoutProducts = async () => {
  return heroLayoutProducts
}

export const getOrders = async () => {
  return getStorefrontOrders()
}

export const getOrderDetails = async () => {
  return orderDetailGroups
}

export const getHelpTopics = async () => {
  return helpTopics
}

export const getHelpFaqs = async () => {
  return helpFaqs
}

export const getFaqCategories = async () => {
  return faqCategories
}
