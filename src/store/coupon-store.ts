// Third-party Imports
import { create } from 'zustand'

type CouponStore = {
  isAddSheetOpen: boolean
  openAddSheet: () => void
  closeAddSheet: () => void
  deletedIds: number[]
  deleteRow: (id: number) => void
}

export const useCouponStore = create<CouponStore>(set => ({
  isAddSheetOpen: false,
  openAddSheet: () => set({ isAddSheetOpen: true }),
  closeAddSheet: () => set({ isAddSheetOpen: false }),
  deletedIds: [],
  deleteRow: id => set(state => ({ deletedIds: [...state.deletedIds, id] }))
}))
