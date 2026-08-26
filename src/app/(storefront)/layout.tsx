import type { ReactNode } from 'react'
import type { Metadata } from 'next'

import { getCaseflowSnapshot } from '@/app/server/caseflow-actions'
import { CaseflowSessionProvider } from '@/contexts/caseflow-session-context'
import Header from '@/shopix/components/layout/header'
import Footer from '@/shopix/components/layout/footer'
import StoreHydration from '@/shopix/components/layout/store-hydration'
import { SettingsProvider } from '@/shopix/contexts/settingsContext'
import { getProducts } from '@/shopix/server/actions'

export const metadata: Metadata = {
  title: 'Next Wave Beverage store',
  description: 'Wholesale Ghost Energy 8.4 oz RTD cases from Next Wave Beverage in Union City.'
}

const StorefrontLayout = async ({ children }: { children: ReactNode }) => {
  const products = await getProducts()
  const { session, state } = await getCaseflowSnapshot()

  return (
    <SettingsProvider>
      <CaseflowSessionProvider session={session} cart={state.cart} skus={state.skus}>
        <div className='bg-background flex min-h-full flex-col'>
          <StoreHydration products={products} />
          <Header />
          <main className='flex-1'>{children}</main>
          <Footer />
        </div>
      </CaseflowSessionProvider>
    </SettingsProvider>
  )
}

export default StorefrontLayout
