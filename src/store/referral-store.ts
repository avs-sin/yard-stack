// Third-party Imports
import { create } from 'zustand'

type ReferralStore = {
  deletedIds: number[]
  deleteRow: (id: number) => void
  statusFilter: string
  setStatusFilter: (v: string) => void
}

export const useReferralStore = create<ReferralStore>(set => ({
  deletedIds: [],
  deleteRow: id => set(state => ({ deletedIds: [...state.deletedIds, id] })),
  statusFilter: 'all',
  setStatusFilter: v => set({ statusFilter: v })
}))
