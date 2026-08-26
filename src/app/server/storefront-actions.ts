'use server'

import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import { storefrontSkus } from '@/domain/sku'
import type { Sku } from '@/types/caseflow'

export async function getStorefrontSkus(): Promise<Sku[]> {
  const { state } = await getCaseflowSnapshot()

  return storefrontSkus(state.skus)
}

export async function getStorefrontSku(id: string): Promise<Sku | undefined> {
  const skus = await getStorefrontSkus()

  return skus.find(sku => sku.id === id)
}
