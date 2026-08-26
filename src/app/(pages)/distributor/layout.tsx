import type { ReactNode } from 'react'

import { getCaseflowSession } from '@/lib/caseflow-session'
import Forbidden from '@/views/pages/misc/forbidden-403'

const DistributorLayout = async ({ children }: { children: ReactNode }) => {
  const session = await getCaseflowSession()

  if (session && session.role !== 'distributor') return <Forbidden />

  return children
}

export default DistributorLayout
