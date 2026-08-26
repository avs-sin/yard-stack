'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import type { ColumnDef, ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'

import { RiMore2Line } from '@remixicon/react'

// Component Imports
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

// Util Imports
import { cn } from '@/lib/utils'

import OrdersDataTable from './orders-data-table'
import OrdersTablePagination from './orders-pagination'
import OrdersTableToolbar from './orders-toolbar'

export type CustomerOrder = {
  id: number
  order: number
  date: string
  status: 'Dispatched' | 'Delivered' | 'Out for Delivery' | 'Cancelled'
  spent: string
}

const statusStyles: Record<CustomerOrder['status'], string> = {
  Dispatched: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400',
  Delivered: 'bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400',
  'Out for Delivery': 'bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400',
  Cancelled: 'bg-muted-foreground/10 text-muted-foreground'
}

const columns: ColumnDef<CustomerOrder>[] = [
  {
    id: 'select',
    size: 40,
    enableSorting: false,
    enableHiding: false,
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
    )
  },
  {
    accessorKey: 'order',
    header: 'Order',
    cell: ({ row }) => <span className='text-primary font-medium'>#{row.original.order}</span>,
    size: 100
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.date}</span>,
    size: 160
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <Badge className={cn('rounded-sm border-none', statusStyles[row.original.status])}>{row.original.status}</Badge>
    ),
    filterFn: 'equalsString',
    size: 160
  },
  {
    accessorKey: 'spent',
    header: 'Spent',
    cell: ({ row }) => <span className='font-medium'>{row.original.spent}</span>,
    size: 100
  },
  {
    id: 'actions',
    header: 'Actions',
    size: 70,
    enableSorting: false,
    enableHiding: false,
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button size='icon' variant='ghost' aria-label='Row actions' />}>
          <RiMore2Line className='size-4.5' />
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          <DropdownMenuItem>Details</DropdownMenuItem>
          <DropdownMenuItem>Archive</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className='text-destructive'>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
]

const data: CustomerOrder[] = [
  { id: 1, order: 5434, date: 'May 16, 2022', status: 'Dispatched', spent: '$73.98' },
  { id: 2, order: 6745, date: 'May 3, 2023', status: 'Dispatched', spent: '$100.39' },
  { id: 3, order: 6087, date: 'Dec 15, 2022', status: 'Out for Delivery', spent: '$809.26' },
  { id: 4, order: 7825, date: 'Aug 5, 2022', status: 'Out for Delivery', spent: '$617.64' },
  { id: 5, order: 5604, date: 'Jun 18, 2022', status: 'Dispatched', spent: '$384.41' },
  { id: 6, order: 5390, date: 'Oct 14, 2022', status: 'Delivered', spent: '$162.85' },
  { id: 7, order: 7279, date: 'Aug 8, 2022', status: 'Delivered', spent: '$591.47' },
  { id: 8, order: 8134, date: 'Jan 22, 2023', status: 'Cancelled', spent: '$231.00' },
  { id: 9, order: 8920, date: 'Mar 10, 2023', status: 'Delivered', spent: '$48.75' },
  { id: 10, order: 9301, date: 'Apr 5, 2023', status: 'Dispatched', spent: '$312.60' }
]

const CustomerOrdersTable = () => {
  // States
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 })

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  return (
    <div className='overflow-hidden rounded-xl border'>
      <div className='overflow-x-auto'>
        <OrdersTableToolbar table={table} />
        <OrdersDataTable table={table} columnCount={columns.length} />
      </div>
      <OrdersTablePagination table={table} />
    </div>
  )
}

export default CustomerOrdersTable
