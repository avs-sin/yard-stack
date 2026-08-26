'use client'

// React Imports
import { useEffect, useState } from 'react'

// Third-party Imports
import type { ColumnDef, ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'

import { useQueryStates } from 'nuqs'

// Type Imports
import type { Referral } from '@/types/referral'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Store Imports
import { useReferralStore } from '@/store/referral-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'
import { referralsSearchParams } from '@/lib/search-params/referrals'

import ReferralTablePagination from './table-pagination'
import ReferralTableToolbar from './table-toolbar'

const statusStyles: Record<Referral['status'], string> = {
  Active: 'bg-success/10 text-success border-none',
  Pending: 'bg-warning/10 text-warning border-none',
  Inactive: 'bg-secondary text-secondary-foreground border-none'
}

const columns: ColumnDef<Referral>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onCheckedChange={v => table.toggleAllRowsSelected(!!v)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox checked={row.getIsSelected()} onCheckedChange={v => row.toggleSelected(!!v)} aria-label='Select row' />
    ),
    size: 50,
    enableSorting: false,
    enableHiding: false
  },
  {
    header: 'User',
    accessorKey: 'user',
    cell: ({ row }) => {
      const initials = row.original.user
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

      return (
        <div className='flex items-center gap-2'>
          <Avatar className='size-9'>
            {row.original.avatar && (
              <AvatarImage src={`/images/avatars/${row.original.avatar}`} alt={row.original.user} />
            )}
            <AvatarFallback className='text-xs'>{initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col'>
            <span className='font-medium'>{row.original.user}</span>
            <span className='text-muted-foreground text-xs'>{row.original.email}</span>
          </div>
        </div>
      )
    },
    size: 220
  },
  {
    header: 'Referred ID',
    accessorKey: 'referred_id',
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.referred_id}</span>,
    size: 130
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => <Badge className={statusStyles[row.original.status]}>{row.original.status}</Badge>,
    filterFn: 'equalsString',
    size: 110
  },
  {
    header: 'Value',
    accessorKey: 'value',
    cell: ({ row }) => <span className='font-medium'>{row.original.value}</span>,
    size: 100
  },
  {
    header: 'Earnings',
    accessorKey: 'earning',
    cell: ({ row }) => <span className='font-medium'>{row.original.earning}</span>,
    size: 100
  }
]

const ReferralTable = ({ data }: { data: Referral[] }) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: referralsSearchParams.page,
    pageSize: referralsSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  // Store
  const deletedIds = useReferralStore(s => s.deletedIds)
  const statusFilter = useReferralStore(s => s.statusFilter)

  // Vars
  const filteredData = useDeleteRow(data, deletedIds)

  useEffect(() => {
    setColumnFilters(prev => {
      const search = prev.filter(f => f.id === 'user')

      if (statusFilter !== 'all') search.push({ id: 'status', value: statusFilter })

      return search
    })
  }, [statusFilter])

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: filteredData,
    columns,
    state: { columnFilters, pagination },
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: updater => {
      const next = typeof updater === 'function' ? updater(pagination) : updater
      const updates: { page?: number; pageSize?: number } = {}

      if (next.pageIndex !== pagination.pageIndex) updates.page = next.pageIndex + 1
      if (next.pageSize !== pagination.pageSize) updates.pageSize = next.pageSize
      if (Object.keys(updates).length) setTableParams(updates)
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  return (
    <div className='bg-card ring-foreground/10 overflow-hidden rounded-xl shadow-xs ring-1'>
      <div className='overflow-x-auto'>
        <ReferralTableToolbar table={table} />
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className='h-14 border-t'>
                {headerGroup.headers.map(header => (
                  <TableHead
                    key={header.id}
                    style={{ width: `${header.getSize()}px` }}
                    className='text-muted-foreground first:pl-6 last:px-6'
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className='h-16 first:pl-6 last:px-6'>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className='h-24 text-center'>
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <ReferralTablePagination table={table} />
    </div>
  )
}

export default ReferralTable
