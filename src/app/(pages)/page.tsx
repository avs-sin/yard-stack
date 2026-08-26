import { redirect } from 'next/navigation'

import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'

const roleHomes = {
  distributor: '/distributor',
  vendor: '/vendor',
  manufacturer: '/manufacturer'
} as const

const Home = async () => {
  const { session } = await getCaseflowSnapshot()

  redirect(roleHomes[session.role])
}

export default Home
