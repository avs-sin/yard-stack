// Third-party Imports
import { create } from 'zustand'

type VendorStore = {
  deletedIds: number[]
  deleteRow: (id: number) => void
}

export const useVendorStore = create<VendorStore>(set => ({
  deletedIds: [],
  deleteRow: id => set(state => ({ deletedIds: [...state.deletedIds, id] }))
}))
