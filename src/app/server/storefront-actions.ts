'use server'

import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import { storefrontSkus } from '@/domain/sku'
import { ghostSkus } from '@/lib/caseflow-ghost'
import type { Sku } from '@/types/caseflow'

export async function getStorefrontSkus(): Promise<Sku[]> {
  const { state } = await getCaseflowSnapshot()

  return storefrontSkus(ghostSkus(state))
}

export async function getStorefrontSku(id: string): Promise<Sku | undefined> {
  const skus = await getStorefrontSkus()

  return skus.find(sku => sku.id === id)
}
