'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// Third-party Imports
import type { ColumnDef, ColumnFiltersState, PaginationState, Row } from '@tanstack/react-table'
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'

import { useQueryStates } from 'nuqs'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'

// Store Imports
import { useProductStore } from '@/store/product-store'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'

// Hook Imports
import { useDeleteRow } from '@/hooks/use-delete-row'

// Util Imports
import { cn } from '@/lib/utils'
import { productsSearchParams } from '@/lib/search-params/products'

// Type Imports
import type { Product } from '@/types/product'

import ProductDataTable from './data-table'
import ProductRowActions from './row-actions'
import ProductTablePagination from './table-pagination'
import ProductTableToolbar from './table-toolbar'

const StockCell = ({ row }: { row: Row<Product> }) => {
  const toggleStock = useProductStore(s => s.toggleStock)
  const { session } = useCaseflowSession()
  const isInStock = row.original.stock === 'In_Stock'
  const readOnly = session?.role !== 'distributor'

  if (readOnly) {
    return <span className='text-muted-foreground text-sm'>{isInStock ? 'In Stock' : 'Out of Stock'}</span>
  }

  return (
    <Switch
      checked={isInStock}
      onCheckedChange={() => toggleStock(row.original.id, isInStock)}
      aria-label='Stock status'
    />
  )
}

const statusStyles: Record<Product['status'], string> = {
  Publish: 'bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400',
  Published: 'bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400',
  Scheduled: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400',
  Inactive: 'bg-destructive/10 text-destructive'
}

const columns: ColumnDef<Product>[] = [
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
    header: 'Product',
    accessorKey: 'product_name',
    cell: ({ row }) => (
      <div className='flex items-center gap-3'>
        <div className='bg-primary/5 flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md'>
          <img
            src={`/images/ecommerce-products/${row.original.image}`}
            alt={row.original.product_name}
            className='size-12 object-contain'
            onError={e => {
              ;(e.target as HTMLImageElement).src = '/images/placeholders/sku.svg'
            }}
          />
        </div>
        <div className='flex min-w-0 flex-col'>
          <span className='font-medium'>{row.original.product_name}</span>
          <span className='text-muted-foreground line-clamp-1 max-w-72 truncate text-xs'>
            {row.original.product_brand}
          </span>
          {row.original.description ? (
            <span className='text-muted-foreground mt-0.5 line-clamp-2 max-w-80 text-xs'>{row.original.description}</span>
          ) : null}
        </div>
      </div>
    ),
    size: 340
  },
  {
    header: 'Category',
    accessorKey: 'category',
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.category}</span>,
    filterFn: 'equalsString',
    size: 130
  },
  {
    header: 'Stock',
    accessorKey: 'stock',
    cell: ({ row }) => <StockCell row={row} />,
    filterFn: 'equalsString',
    size: 90,
    enableSorting: false
  },
  {
    header: 'SKU',
    accessorKey: 'sku',
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.sku}</span>,
    size: 100
  },
  {
    header: 'Price',
    accessorKey: 'price',
    cell: ({ row }) => <span className='font-medium'>{row.original.price}</span>,
    size: 100
  },
  {
    header: 'Qty',
    accessorKey: 'qty',
    cell: ({ row }) => <span>{row.original.qty}</span>,
    size: 80
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => (
      <Badge className={cn('rounded-sm border-none capitalize', statusStyles[row.original.status])}>
        {row.original.status}
      </Badge>
    ),
    filterFn: 'equalsString',
    size: 110
  },
  {
    id: 'actions',
    header: () => 'Actions',
    cell: ({ row }) => <ProductRowActions rowId={row.original.id} skuCode={row.original.sku} />,
    size: 70,
    enableSorting: false,
    enableHiding: false
  }
]

export type ProductTableMode = 'full' | 'catalog' | 'supplier'

type ProductListTableProps = {
  data: Product[]
  mode?: ProductTableMode
}

const ProductListTable = ({ data, mode = 'full' }: ProductListTableProps) => {
  // States
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const [{ page, pageSize }, setTableParams] = useQueryStates({
    page: productsSearchParams.page,
    pageSize: productsSearchParams.pageSize
  })

  const pagination: PaginationState = { pageIndex: page - 1, pageSize }

  const deletedIds = useProductStore(s => s.deletedIds)
  const stockOverrides = useProductStore(s => s.stockOverrides)
  const statusFilter = useProductStore(s => s.statusFilter)
  const categoryFilter = useProductStore(s => s.categoryFilter)
  const stockFilter = useProductStore(s => s.stockFilter)
  const filteredData = useDeleteRow(data, deletedIds)

  // Vars
  const dataWithOverrides = useMemo(
    () =>
      filteredData.map(p =>
        p.id in stockOverrides
          ? { ...p, stock: (stockOverrides[p.id] ? 'In_Stock' : 'Out_of_Stock') as Product['stock'] }
          : p
      ),
    [filteredData, stockOverrides]
  )

  useEffect(() => {
    setColumnFilters(prev => {
      const search = prev.filter(f => f.id === 'product_name')

      if (statusFilter !== 'all') search.push({ id: 'status', value: statusFilter })
      if (categoryFilter !== 'all') search.push({ id: 'category', value: categoryFilter })
      if (stockFilter !== 'all') search.push({ id: 'stock', value: stockFilter })

      return search
    })
  }, [statusFilter, categoryFilter, stockFilter])

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: dataWithOverrides,
    columns,
    state: {
      columnFilters,
      pagination,
      columnVisibility: { price: mode !== 'supplier', qty: mode !== 'catalog' }
    },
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
        <ProductTableToolbar table={table} hideAdd={mode !== 'full'} />
        <ProductDataTable table={table} columnCount={columns.length} />
      </div>
      <ProductTablePagination table={table} />
    </div>
  )
}

export default ProductListTable
