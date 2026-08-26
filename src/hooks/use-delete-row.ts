'use client'

// React Imports
import { useMemo } from 'react'

export function useDeleteRow<T extends { id: number }>(data: T[], deletedIds: number[]): T[] {
  return useMemo(() => data.filter(row => !deletedIds.includes(row.id)), [data, deletedIds])
}
