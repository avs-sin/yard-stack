'use client'

// React Imports
import { useMemo } from 'react'

export function useDeleteRow<T extends { id: string | number }>(data: T[], deletedIds: Array<string | number>): T[] {
  return useMemo(() => data.filter(row => !deletedIds.includes(row.id)), [data, deletedIds])
}
