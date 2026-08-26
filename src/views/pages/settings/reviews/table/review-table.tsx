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
import type { Review } from '@/types/review'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Store Imports
import { useReviewStore } from '@/store/review-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'
import { reviewsSearchParams } from '@/lib/search-params/reviews'

import ReviewRowActions from './row-actions'
import ReviewTablePagination from './table-pagination'
import ReviewTableToolbar from './table-toolbar'

const columns: ColumnDef<Review>[] = [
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
    header: 'Product',
    accessorKey: 'product_name',
    cell: ({ row }) => (
      <div className='flex items-center gap-3'>
        <div className='bg-muted flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md'>
          <img
            src={`/images/ecommerce-products/${row.original.product_image}`}
            alt={row.original.product_name}
            className='size-full object-contain'
          />
        </div>
        <div>
          <p className='font-medium'>{row.original.product_name}</p>
          <p className='text-muted-foreground line-clamp-1 max-w-48 truncate text-xs'>
            {row.original.product_description}
          </p>
        </div>
      </div>
    ),
    size: 300
  },
  {
    header: 'Reviewer',
    accessorKey: 'reviewer_name',
    cell: ({ row }) => {
      const initials = row.original.reviewer_name
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

      return (
        <div className='flex items-center gap-2'>
          <Avatar className='size-9'>
            {row.original.reviewer_avatar && (
              <AvatarImage src={`/images/avatars/${row.original.reviewer_avatar}`} alt={row.original.reviewer_name} />
            )}
            <AvatarFallback className='text-xs'>{initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col'>
            <span className='font-medium'>{row.original.reviewer_name}</span>
            <span className='text-muted-foreground text-xs'>{row.original.reviewer_email}</span>
          </div>
        </div>
      )
    },
    size: 220
  },
  {
    header: 'Review',
    accessorKey: 'rating',
    cell: ({ row }) => <span>{row.original.rating}</span>,
    size: 80
  },
  {
    header: 'Date',
    accessorKey: 'date',
    cell: ({ row }) => <span className='text-muted-foreground whitespace-nowrap'>{row.original.date}</span>,
    size: 130
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => (
      <Badge
        className={
          row.original.status === 'Published'
            ? 'bg-success/10 text-success border-none'
            : 'bg-warning/10 text-warning border-none'
        }
      >
        {row.original.status}
      </Badge>
    ),
    filterFn: 'equalsString',
    size: 110
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <ReviewRowActions rowId={row.original.id} />,
    size: 70,
    enableSorting: false,
    enableHiding: false
  }
]

const ReviewTable = ({ data }: { data: Review[] }) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: reviewsSearchParams.page,
    pageSize: reviewsSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  // Store
  const deletedIds = useReviewStore(s => s.deletedIds)
  const statusFilter = useReviewStore(s => s.statusFilter)

  // Vars
  const filteredData = useDeleteRow(data, deletedIds)

  useEffect(() => {
    setColumnFilters(prev => {
      const search = prev.filter(f => f.id === 'reviewer_name')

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
        <ReviewTableToolbar table={table} />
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
      <ReviewTablePagination table={table} />
    </div>
  )
}

export default ReviewTable
