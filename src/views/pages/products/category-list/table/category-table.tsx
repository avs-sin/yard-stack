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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Store Imports
import { useCategoryStore } from '@/store/category-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'

// Type Imports
import type { Category } from '@/types/category'
import { categoriesSearchParams } from '@/lib/search-params/categories'

import CategoryRowActions from './row-actions'
import CategoryTablePagination from './table-pagination'
import CategoryTableToolbar from './table-toolbar'

const columns: ColumnDef<Category>[] = [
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
    header: 'Categories',
    accessorKey: 'categories',
    cell: ({ row }) => (
      <div className='flex items-center gap-3'>
        <Avatar className='size-10 rounded-md'>
          <AvatarImage
            src={`/images/ecommerce-products/${row.original.cat_image}`}
            alt={row.original.categories}
            className='object-contain'
          />
          <AvatarFallback className='bg-primary/10 text-primary rounded-md text-xs'>
            {row.original.categories.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className='font-medium'>{row.original.categories}</p>
          <p className='text-muted-foreground line-clamp-1 max-w-64 truncate text-xs'>{row.original.category_detail}</p>
        </div>
      </div>
    ),
    size: 320
  },
  {
    header: 'Total Products',
    accessorKey: 'total_products',
    cell: ({ row }) => <span>{row.original.total_products.toLocaleString()}</span>,
    size: 140
  },
  {
    header: 'Total Earnings',
    accessorKey: 'total_earnings',
    cell: ({ row }) => <span className='font-medium'>{row.original.total_earnings}</span>,
    size: 140
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <CategoryRowActions rowId={row.original.id} />,
    size: 70,
    enableSorting: false
  }
]

const CategoryTable = ({ data }: { data: Category[] }) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: categoriesSearchParams.page,
    pageSize: categoriesSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  const deletedIds = useCategoryStore(s => s.deletedIds)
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
        <CategoryTableToolbar table={table} />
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
                    <TableCell key={cell.id} className='h-16 first:pl-6 last:px-6'>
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
      <CategoryTablePagination table={table} />
    </div>
  )
}

export default CategoryTable
