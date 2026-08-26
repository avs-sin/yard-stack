import type { ReactNode } from 'react'

import { getCaseflowSession } from '@/lib/caseflow-session'
import Forbidden from '@/views/pages/misc/forbidden-403'
import Unauthorized from '@/views/pages/misc/unauthorized-access-401'

const ManufacturerLayout = async ({ children }: { children: ReactNode }) => {
  const session = await getCaseflowSession()

  if (!session) return <Unauthorized />
  if (session.role !== 'manufacturer') return <Forbidden />

  return children
}

export default ManufacturerLayout
