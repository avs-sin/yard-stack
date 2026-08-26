// Third-party Imports
import { create } from 'zustand'

type OrderStore = {
  deletedIds: Array<string | number>
  deleteRow: (id: string | number) => void
}

export const useOrderStore = create<OrderStore>(set => ({
  deletedIds: [],
  deleteRow: id => set(state => ({ deletedIds: [...state.deletedIds, id] }))
}))
