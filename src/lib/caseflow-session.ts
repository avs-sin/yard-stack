import { cookies } from 'next/headers'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import type { CaseflowRole, CaseflowSession } from '@/types/caseflow'

export const CASEFLOW_SESSION_COOKIE = 'caseflow-session'

export const ROLE_ACTORS: Record<CaseflowRole, string> = {
  distributor: CASEFLOW_IDS.distributor,
  vendor: CASEFLOW_IDS.retailer,
  manufacturer: CASEFLOW_IDS.manufacturerGhost,
  store: CASEFLOW_IDS.retailer
}

export function parseCaseflowSession(value?: string): CaseflowSession | null {
  if (!value) return null

  try {
    const parsed = JSON.parse(value) as CaseflowSession

    if (
      parsed.role === 'distributor' ||
      parsed.role === 'vendor' ||
      parsed.role === 'manufacturer' ||
      parsed.role === 'store'
    ) {
      return { role: parsed.role, actorId: parsed.actorId || ROLE_ACTORS[parsed.role] }
    }
  } catch {
    return null
  }

  return null
}

export async function getCaseflowSession(): Promise<CaseflowSession | null> {
  const store = await cookies()

  return parseCaseflowSession(store.get(CASEFLOW_SESSION_COOKIE)?.value)
}

export async function getRequiredCaseflowSession(): Promise<CaseflowSession> {
  return (
    (await getCaseflowSession()) ?? {
      role: 'distributor',
      actorId: ROLE_ACTORS.distributor
    }
  )
}
