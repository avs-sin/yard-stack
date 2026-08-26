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

import Link from 'next/link'
import { useQueryStates } from 'nuqs'

import { useCaseflowSession } from '@/contexts/caseflow-session-context'

// Type Imports
import type { Order } from '@/types/order'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'

// Store Imports
import { useOrderStore } from '@/store/order-store'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'

// Util Imports
import { cn } from '@/lib/utils'
import { ordersSearchParams } from '@/lib/search-params/orders'

import OrderDataTable from './data-table'
import OrderRowActions from './row-actions'
import OrderTablePagination from './table-pagination'
import OrderTableToolbar from './table-toolbar'

const OrderNumberLink = ({ order }: { order: Order }) => {
  const { session } = useCaseflowSession()

  const href =
    session?.role === 'manufacturer'
      ? `/manufacturer/purchase-orders/${order.id}`
      : session?.role === 'vendor'
        ? `/vendor/orders/${order.id}`
        : `/distributor/orders/${order.id}`

  return (
    <Link href={href} className='text-primary font-medium'>
      #{order.order}
    </Link>
  )
}

const statusStyles: Record<Order['status'], string> = {
  Pending: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400',
  Dispatched: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400',
  Delivered: 'bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400',
  'Out for Delivery': 'bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400',
  Cancelled: 'bg-muted-foreground/10 text-muted-foreground'
}

const paymentTextStyles: Record<Order['payment'], string> = {
  Paid: 'text-green-600 dark:text-green-400',
  Pending: 'text-amber-600 dark:text-amber-400',
  Failed: 'text-destructive',
  Cancelled: 'text-muted-foreground'
}

function formatDate(dateStr: string, timeStr: string) {
  const [month, day, year] = dateStr.split('/')
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  const formatted = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  const timeParts = timeStr.match(/(\d+:\d+)/)

  return { date: formatted, time: timeParts?.[1] ?? timeStr }
}

function PaypalIcon() {
  return (
    <div className='flex size-6 items-center justify-center rounded-full bg-[#003087] text-xs font-bold text-white'>
      P
    </div>
  )
}

function MastercardIcon() {
  return (
    <div className='relative flex size-6 shrink-0 items-center'>
      <div className='size-4 rounded-full bg-red-500 opacity-90' />
      <div className='-ml-2 size-4 rounded-full bg-amber-400 opacity-90' />
    </div>
  )
}

const columns: ColumnDef<Order>[] = [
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
    header: 'Order',
    accessorKey: 'order',
    cell: ({ row }) => <OrderNumberLink order={row.original} />,
    size: 100
  },
  {
    header: 'Date',
    accessorKey: 'date',
    cell: ({ row }) => {
      const { date, time } = formatDate(row.original.date, row.original.time)

      return (
        <span className='whitespace-nowrap'>
          {date}, {time}
        </span>
      )
    },
    size: 170
  },
  {
    header: 'Customers',
    accessorKey: 'customer',
    cell: ({ row }) => {
      const initials = row.original.customer
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

      return (
        <div className='flex items-center gap-3'>
          <Avatar className='size-9'>
            {row.original.avatar && (
              <AvatarImage src={`/images/avatars/${row.original.avatar}`} alt={row.original.customer} />
            )}
            <AvatarFallback className='text-xs'>{initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col'>
            <span className='font-medium'>{row.original.customer}</span>
            <span className='text-muted-foreground text-xs'>{row.original.email}</span>
          </div>
        </div>
      )
    },
    size: 230
  },
  {
    header: 'Payment',
    accessorKey: 'payment',
    cell: ({ row }) => (
      <span className={cn('font-medium', paymentTextStyles[row.original.payment])}>{row.original.payment}</span>
    ),
    filterFn: 'equalsString',
    size: 100
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => (
      <Badge className={cn('rounded-sm border-none', statusStyles[row.original.status])}>{row.original.status}</Badge>
    ),
    filterFn: 'equalsString',
    size: 140
  },
  {
    header: 'Method',
    accessorKey: 'method',
    cell: ({ row }) => (
      <div className='flex items-center gap-2'>
        {row.original.method === 'paypal' ? <PaypalIcon /> : <MastercardIcon />}
        <span className='text-muted-foreground text-xs'>…{row.original.method_number}</span>
      </div>
    ),
    size: 120
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <OrderRowActions rowId={row.original.id} />,
    size: 70,
    enableSorting: false,
    enableHiding: false
  }
]

const OrderListTable = ({ data }: { data: Order[] }) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: ordersSearchParams.page,
    pageSize: ordersSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  // Hooks
  const deletedIds = useOrderStore(s => s.deletedIds)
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
        <OrderTableToolbar table={table} />
        <OrderDataTable table={table} columnCount={columns.length} />
      </div>
      <OrderTablePagination table={table} />
    </div>
  )
}

export default OrderListTable
