'use client'

// React Imports
import { useState } from 'react'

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

import { RiArrowDownSLine, RiArrowUpSLine } from '@remixicon/react'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Store Imports
import { useCouponStore } from '@/store/coupon-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'

// Util Imports
import { cn } from '@/lib/utils'

// Type Imports
import type { Coupon } from '@/types/coupon'
import { couponsSearchParams } from '@/lib/search-params/coupons'

import CouponRowActions from './row-actions'
import CouponTablePagination from './table-pagination'
import CouponTableToolbar from './table-toolbar'

const statusStyles: Record<Coupon['status'], string> = {
  Active: 'bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400',
  Expired: 'bg-destructive/10 text-destructive',
  Inactive: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400'
}

const columns: ColumnDef<Coupon>[] = [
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
    enableSorting: false
  },
  {
    header: 'Coupon Code',
    accessorKey: 'coupon_code',
    cell: ({ row }) => (
      <div>
        <p className='font-mono font-medium'>{row.original.coupon_code}</p>
        <p className='text-muted-foreground text-xs'>{row.original.coupon_description}</p>
      </div>
    ),
    size: 200
  },
  {
    header: 'Discount',
    accessorKey: 'discount',
    cell: ({ row }) => (
      <div>
        <p className='font-medium'>{row.original.discount}</p>
        <p className='text-muted-foreground text-xs capitalize'>{row.original.type}</p>
      </div>
    ),
    size: 130
  },
  {
    header: 'Usage',
    accessorKey: 'usage',
    cell: ({ row }) => <span>{row.original.usage}</span>,
    size: 100
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => (
      <Badge className={cn('rounded-sm border-none', statusStyles[row.original.status])}>{row.original.status}</Badge>
    ),
    size: 110
  },
  {
    header: 'Valid Until',
    accessorKey: 'valid_until',
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.valid_until}</span>,
    size: 140
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <CouponRowActions rowId={row.original.id} />,
    size: 70,
    enableSorting: false
  }
]

const CouponsTable = ({ data }: { data: Coupon[] }) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: couponsSearchParams.page,
    pageSize: couponsSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  const deletedIds = useCouponStore(s => s.deletedIds)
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
      <CardHeader className='p-6'>
        <CardTitle>Discount Coupons</CardTitle>
      </CardHeader>
      <div className='overflow-x-auto'>
        <CouponTableToolbar table={table} />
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
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <div
                        className='flex h-full cursor-pointer items-center justify-between gap-2 select-none'
                        onClick={header.column.getToggleSortingHandler()}
                        tabIndex={0}
                        onKeyDown={e => {
                          if (e.key === 'Enter') header.column.getToggleSortingHandler()?.(e)
                        }}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {{
                          asc: <RiArrowUpSLine className='size-4 opacity-60' />,
                          desc: <RiArrowDownSLine className='size-4 opacity-60' />
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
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
                    <TableCell key={cell.id} className='h-14 first:pl-6 last:px-6'>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <CouponTablePagination table={table} />
    </div>
  )
}

export default CouponsTable
