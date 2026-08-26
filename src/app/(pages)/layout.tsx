import type { ReactNode } from 'react'

import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import PagesShell from '@/components/layout/pages-shell'
import { CaseflowSessionProvider } from '@/contexts/caseflow-session-context'
import { getPortalBanner } from '@/lib/caseflow-banner'

const PagesLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  const { session, state } = await getCaseflowSnapshot()
  const banner = getPortalBanner(session, state)

  return (
    <CaseflowSessionProvider session={session} cart={state.cart} skus={state.skus}>
      <PagesShell title={banner.title} subtitle={banner.subtitle} stats={banner.stats}>
        {children}
      </PagesShell>
    </CaseflowSessionProvider>
  )
}

export default PagesLayout
