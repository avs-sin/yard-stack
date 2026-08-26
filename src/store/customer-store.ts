// Third-party Imports
import { create } from 'zustand'

type CustomerStore = {
  deletedIds: number[]
  deleteRow: (id: number) => void
}

export const useCustomerStore = create<CustomerStore>(set => ({
  deletedIds: [],
  deleteRow: id => set(state => ({ deletedIds: [...state.deletedIds, id] }))
}))
