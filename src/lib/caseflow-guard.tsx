import { getCaseflowSession } from '@/lib/caseflow-session'
import type { CaseflowRole } from '@/types/caseflow'
import Forbidden from '@/views/pages/misc/forbidden-403'
import Unauthorized from '@/views/pages/misc/unauthorized-access-401'

export async function requireRole(role: CaseflowRole) {
  const session = await getCaseflowSession()

  if (!session) return <Unauthorized />
  if (session.role !== role) return <Forbidden />

  return null
}
