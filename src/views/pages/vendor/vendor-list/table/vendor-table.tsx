'use client'

// React Imports
import { useMemo, useState } from 'react'

import Link from 'next/link'

// Third-party Imports
import type { ColumnDef, ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'

import { flexRender } from '@tanstack/react-table'
import { RiFileExcelLine, RiFileTextLine, RiSearchLine, RiStarLine, RiUploadLine } from '@remixicon/react'
import Papa from 'papaparse'
import * as XLSX from 'xlsx'

// Type Imports
import type { Vendor, VendorStatus } from '@/types/vendor'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from '@/components/ui/pagination'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table as UiTable, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Store Imports
import { useVendorStore } from '@/store/vendor-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'
import { usePagination } from '@/hooks/use-pagination'

// Util Imports
import { manufacturerRecordHref } from '@/lib/distributor-manufacturers'
import { cn } from '@/lib/utils'

import VendorRowActions from './row-actions'

const statusStyles: Record<VendorStatus, string> = {
  Active: 'bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400',
  Pending: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400',
  Inactive: 'bg-muted-foreground/10 text-muted-foreground',
  Suspended: 'bg-destructive/10 text-destructive'
}

function StarRating({ rating }: { rating: string }) {
  const value = parseFloat(rating)
  const full = Math.floor(value)
  const half = value % 1 >= 0.5

  return (
    <div className='flex items-center gap-1'>
      {Array.from({ length: 5 }, (_, i) => (
        <RiStarLine
          key={i}
          className={cn(
            'size-3.5',
            i < full
              ? 'fill-amber-400 text-amber-400'
              : half && i === full
                ? 'fill-amber-400/50 text-amber-400'
                : 'text-muted-foreground/30'
          )}
        />
      ))}
      <span className='text-muted-foreground ml-1 text-xs'>{rating}</span>
    </div>
  )
}

type VendorTableLabels = {
  title: string
  searchPlaceholder: string
  nameHeader: string
  empty: string
  exportPrefix: string
  exportSheet: string
}

const defaultLabels: VendorTableLabels = {
  title: 'All Vendors',
  searchPlaceholder: 'Search Vendors',
  nameHeader: 'Vendor',
  empty: 'No vendors found.',
  exportPrefix: 'vendors',
  exportSheet: 'Vendors'
}

function getVendorColumns(nameHeader: string, recordHref?: (id: number) => string): ColumnDef<Vendor>[] {
  return [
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
    header: nameHeader,
    accessorKey: 'vendor_name',
    cell: ({ row }) => {
      const content = (
        <>
          <Avatar className='size-9 rounded-lg'>
            <AvatarImage
              src={`/images/vendors/vendors-logo-${row.original.logo_id}.webp`}
              alt={row.original.vendor_name}
            />
            <AvatarFallback className='rounded-lg text-xs'>{row.original.vendor_name[0]}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col'>
            <span className='font-medium'>{row.original.vendor_name}</span>
            <span className='text-muted-foreground text-xs'>{row.original.vendor_category}</span>
          </div>
        </>
      )

      if (!recordHref) {
        return <div className='flex items-center gap-3'>{content}</div>
      }

      return (
        <Link
          href={recordHref(row.original.id)}
          className='hover:text-primary -mx-2 -my-3 flex items-center gap-3 px-2 py-3'
        >
          {content}
        </Link>
      )
    },
    size: 220
  },
  {
    header: 'Contact',
    accessorKey: 'email',
    cell: ({ row }) => (
      <div className='flex flex-col'>
        <span className='text-sm'>{row.original.email}</span>
        <span className='text-muted-foreground text-xs'>{row.original.phone}</span>
      </div>
    ),
    size: 220
  },
  {
    header: 'Location',
    accessorKey: 'location',
    cell: ({ row }) => <span>{row.original.location}</span>,
    size: 150
  },
  {
    header: 'Products',
    accessorKey: 'products',
    cell: ({ row }) => <span>{row.original.products}</span>,
    size: 90
  },
  {
    header: 'Rating',
    accessorKey: 'rating',
    cell: ({ row }) => <StarRating rating={row.original.rating} />,
    size: 130
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => (
      <Badge className={cn('rounded-sm border-none', statusStyles[row.original.status])}>{row.original.status}</Badge>
    ),
    filterFn: 'equalsString',
    size: 100
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <VendorRowActions rowId={row.original.id} recordHref={recordHref} />,
    size: 70,
    enableSorting: false,
    enableHiding: false
  }
  ]
}

const VendorTable = ({
  data,
  kind,
  labels: labelOverrides
}: {
  data: Vendor[]
  kind?: 'manufacturers'
  labels?: Partial<VendorTableLabels>
}) => {
  const labels = { ...defaultLabels, ...labelOverrides }
  const recordHref = kind === 'manufacturers' ? manufacturerRecordHref : undefined
  const columns = useMemo(() => getVendorColumns(labels.nameHeader, recordHref), [labels.nameHeader, recordHref])
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 })

  // Store
  const deletedIds = useVendorStore(s => s.deletedIds)

  // Vars
  const filteredData = useDeleteRow(data, deletedIds)

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: filteredData,
    columns,
    state: { columnFilters, pagination },
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage: table.getState().pagination.pageIndex + 1,
    totalPages: table.getPageCount(),
    paginationItemsToDisplay: 5
  })

  const exportToCSV = () => {
    const rows = table.getFilteredRowModel().rows.map(r => r.original)
    const csv = Papa.unparse(rows, { header: true })
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${labels.exportPrefix}-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportToExcel = () => {
    const rows = table.getFilteredRowModel().rows.map(r => r.original)
    const ws = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(wb, ws, labels.exportSheet)
    XLSX.writeFile(wb, `${labels.exportPrefix}-${new Date().toISOString().split('T')[0]}.xlsx`)
  }

  return (
    <div className='bg-card ring-foreground/10 overflow-hidden rounded-xl shadow-xs ring-1'>
      <div className='p-6'>
        <h5 className='text-foreground mb-4 text-lg font-medium'>{labels.title}</h5>
        <div className='flex flex-col items-center gap-3 md:flex-row'>
          <div className='w-full max-w-60 md:w-auto'>
            <Label htmlFor='vendor-search' className='sr-only'>
              Search
            </Label>
            <InputGroup>
              <InputGroupAddon>
                <RiSearchLine className='size-4' />
              </InputGroupAddon>
              <InputGroupInput
                id='vendor-search'
                placeholder={labels.searchPlaceholder}
                value={(table.getColumn('vendor_name')?.getFilterValue() as string) ?? ''}
                onChange={e => table.getColumn('vendor_name')?.setFilterValue(e.target.value)}
              />
            </InputGroup>
          </div>
          <div className='flex flex-1 items-center justify-end gap-4'>
            <Select
              items={[10, 25, 50, 100].map(s => ({ label: String(s), value: String(s) }))}
              value={String(table.getState().pagination.pageSize)}
              onValueChange={val => val && table.setPageSize(Number(val))}
            >
              <SelectTrigger className='w-20'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {[10, 25, 50, 100].map(s => (
                    <SelectItem key={s} value={String(s)}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant='secondary' />}>
                <RiUploadLine className='size-4' />
                <span className='max-sm:hidden'>Export</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end' className='w-36'>
                <DropdownMenuItem onClick={exportToCSV}>
                  <RiFileTextLine className='mr-2 size-4' />
                  CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={exportToExcel}>
                  <RiFileExcelLine className='mr-2 size-4' />
                  Excel
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <div className='overflow-x-auto'>
        <UiTable>
          <TableHeader>
            {table.getHeaderGroups().map(hg => (
              <TableRow key={hg.id} className='h-14 border-t'>
                {hg.headers.map(header => (
                  <TableHead
                    key={header.id}
                    style={{ width: `${header.getSize()}px` }}
                    className='text-muted-foreground first:pl-6 last:px-6'
                  >
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <div
                        className='flex cursor-pointer items-center gap-2 select-none'
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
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
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className='py-3 first:pl-6 last:px-6'>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className='h-24 text-center'>
                  {labels.empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </UiTable>
      </div>

      <div className='flex items-center justify-between gap-3 border-t px-6 py-4 max-sm:flex-col'>
        <p className='text-muted-foreground text-sm whitespace-nowrap'>
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getRowCount()
          )}{' '}
          of {table.getRowCount()} entries
        </p>
        <Pagination className='sm:justify-end'>
          <PaginationContent>
            <PaginationItem>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className='disabled:pointer-events-none disabled:opacity-50'
              >
                ‹
              </Button>
            </PaginationItem>
            {showLeftEllipsis && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            {pages.map(page => {
              const isActive = page === table.getState().pagination.pageIndex + 1

              return (
                <PaginationItem key={page}>
                  <Button
                    size='icon'
                    variant={isActive ? 'default' : 'ghost'}
                    onClick={() => table.setPageIndex(page - 1)}
                  >
                    {page}
                  </Button>
                </PaginationItem>
              )
            })}
            {showRightEllipsis && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className='disabled:pointer-events-none disabled:opacity-50'
              >
                ›
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}

export default VendorTable
