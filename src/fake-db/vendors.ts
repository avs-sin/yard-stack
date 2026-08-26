import { manufacturerToVendor } from '@/fake-db/caseflow/adapters'
import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { ghostSkus } from '@/lib/caseflow-ghost'
import type { Vendor } from '@/types/vendor'

const state = createCaseflowSeed()
const manufacturer = state.companies.find(company => company.id === CASEFLOW_IDS.manufacturerGhost)

export const vendors: Vendor[] = manufacturer
  ? [manufacturerToVendor(manufacturer, ghostSkus(state).filter(sku => sku.manufacturerId === manufacturer.id).length)]
  : []
