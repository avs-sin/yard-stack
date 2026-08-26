'use client'

import { useLayoutEffect } from 'react'

import { useProductsStore } from '@/shopix/store/use-products-store'
import { useOrdersStore } from '@/shopix/store/orders-store'
import type { Product } from '@/shopix/types/product'

type Props = {
  products: Product[]
}

const StoreHydration = ({ products }: Props) => {
  useLayoutEffect(() => {
    void Promise.all([useProductsStore.persist.rehydrate(), useOrdersStore.persist.rehydrate()]).then(() => {
      useProductsStore.getState().initialize({ products })
      useProductsStore.setState({ isHydrated: true })
    })
  }, [products])

  return null
}

export default StoreHydration
