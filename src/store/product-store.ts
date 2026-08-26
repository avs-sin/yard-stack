// Third-party Imports
import { create } from 'zustand'

type ProductStore = {
  deletedIds: Array<string | number>
  deleteRow: (id: string | number) => void
  stockOverrides: Record<string, boolean>
  toggleStock: (id: string | number, currentValue: boolean) => void
  statusFilter: string
  categoryFilter: string
  stockFilter: string
  setStatusFilter: (v: string) => void
  setCategoryFilter: (v: string) => void
  setStockFilter: (v: string) => void
}

export const useProductStore = create<ProductStore>(set => ({
  deletedIds: [],
  deleteRow: id => set(state => ({ deletedIds: [...state.deletedIds, id] })),
  stockOverrides: {},
  toggleStock: (id, currentValue) =>
    set(state => ({ stockOverrides: { ...state.stockOverrides, [id]: !currentValue } })),
  statusFilter: 'all',
  categoryFilter: 'all',
  stockFilter: 'all',
  setStatusFilter: v => set({ statusFilter: v }),
  setCategoryFilter: v => set({ categoryFilter: v }),
  setStockFilter: v => set({ stockFilter: v })
}))
