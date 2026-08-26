'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import type { ColumnDef, ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'

import { useQueryStates } from 'nuqs'

// Component Imports
import Link from 'next/link'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { vendorAccountHref } from '@/lib/distributor-vendors'

// Store Imports
import { useCustomerStore } from '@/store/customer-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'

// Type Imports
import type { Customer } from '@/types/customer'
import { customersSearchParams } from '@/lib/search-params/customers'

import CustomerDataTable from './data-table'
import CustomerRowActions from './row-actions'
import CustomerTablePagination from './table-pagination'
import CustomerTableToolbar from './table-toolbar'

const columns: ColumnDef<Customer>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onCheckedChange={value => table.toggleAllRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    size: 50,
    enableSorting: false,
    enableHiding: false
  },
  {
    header: 'Customer',
    accessorKey: 'customer',
    cell: ({ row }) => {
      const initials = row.original.customer
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

      return (
        <Link
          href={vendorAccountHref(row.original.customer_id)}
          className='hover:text-primary -mx-2 -my-3 flex items-center gap-3 px-2 py-3'
        >
          <Avatar className='size-9'>
            {row.original.image && (
              <AvatarImage src={`/images/avatars/${row.original.image}`} alt={row.original.customer} />
            )}
            <AvatarFallback className='text-xs'>{initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col'>
            <span className='font-medium'>{row.original.customer}</span>
            <span className='text-muted-foreground text-xs'>{row.original.email}</span>
          </div>
        </Link>
      )
    },
    size: 240
  },
  {
    header: 'Customer ID',
    accessorKey: 'customer_id',
    cell: ({ row }) => <span className='text-muted-foreground'>#{row.original.customer_id}</span>,
    size: 130
  },
  {
    header: 'Country',
    accessorKey: 'country',
    cell: ({ row }) => <span>{row.original.country}</span>,
    size: 150
  },
  {
    header: 'Order',
    accessorKey: 'order',
    cell: ({ row }) => <span>{row.original.order}</span>,
    size: 90
  },
  {
    header: 'Total Spent',
    accessorKey: 'total_spent',
    cell: ({ row }) => <span className='font-medium'>{row.original.total_spent}</span>,
    size: 120
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <CustomerRowActions rowId={row.original.id} customerId={row.original.customer_id} />,
    size: 70,
    enableSorting: false,
    enableHiding: false
  }
]

const CustomerTable = ({ data }: { data: Customer[] }) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: customersSearchParams.page,
    pageSize: customersSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  const deletedIds = useCustomerStore(s => s.deletedIds)
  const filteredData = useDeleteRow(data, deletedIds)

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
        <CustomerTableToolbar table={table} />
        <CustomerDataTable table={table} columnCount={columns.length} />
      </div>
      <CustomerTablePagination table={table} />
    </div>
  )
}

export default CustomerTable
