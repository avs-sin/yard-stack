import { describe, expect, it } from 'vitest'

import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'
import { parseCaseflowSession, ROLE_ACTORS } from '@/lib/caseflow-session'

describe('demo role session', () => {
  it('parses store as a first-class role', () => {
    expect(parseCaseflowSession(JSON.stringify({ role: 'store', actorId: CASEFLOW_IDS.retailer }))).toEqual({
      role: 'store',
      actorId: CASEFLOW_IDS.retailer
    })
    expect(ROLE_ACTORS.store).toBe(CASEFLOW_IDS.retailer)
  })
})
