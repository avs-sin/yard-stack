'use client'

import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'

import type { Cart, CaseflowSession, Sku } from '@/types/caseflow'

type CaseflowSessionContextValue = {
  session: CaseflowSession | null
  cart: Cart | null
  skus: Sku[]
}

const CaseflowSessionContext = createContext<CaseflowSessionContextValue>({
  session: null,
  cart: null,
  skus: []
})

export function CaseflowSessionProvider({
  session,
  cart,
  skus,
  children
}: CaseflowSessionContextValue & { children: ReactNode }) {
  return <CaseflowSessionContext.Provider value={{ session, cart, skus }}>{children}</CaseflowSessionContext.Provider>
}

export function useCaseflowSession() {
  return useContext(CaseflowSessionContext)
}
