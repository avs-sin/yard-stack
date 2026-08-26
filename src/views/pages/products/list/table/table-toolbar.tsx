'use client'

// React Imports
import { useEffect } from 'react'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import type { Table } from '@tanstack/react-table'
import { useQueryState } from 'nuqs'

import { RiFileExcelLine, RiFileTextLine, RiAddLine, RiSearchLine, RiUploadLine } from '@remixicon/react'
import Papa from 'papaparse'
import * as XLSX from 'xlsx'

// Component Imports
import { Button, buttonVariants } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Store Imports
import { useProductStore } from '@/store/product-store'
import { productsSearchParams } from '@/lib/search-params/products'

// Type Imports
import type { Product } from '@/types/product'

// Props
type Props = {
  table: Table<Product>
  hideAdd?: boolean
}

const ProductTableToolbar = ({ table, hideAdd }: Props) => {
  const [search, setSearch] = useQueryState('search', productsSearchParams.search)

  useEffect(() => {
    table.getColumn('product_name')?.setFilterValue(search || undefined)
  }, [search, table])

  const statusFilter = useProductStore(s => s.statusFilter)
  const categoryFilter = useProductStore(s => s.categoryFilter)
  const stockFilter = useProductStore(s => s.stockFilter)
  const setStatusFilter = useProductStore(s => s.setStatusFilter)
  const setCategoryFilter = useProductStore(s => s.setCategoryFilter)
  const setStockFilter = useProductStore(s => s.setStockFilter)

  const exportToCSV = () => {
    const rows = table.getFilteredRowModel().rows.map(r => r.original)
    const csv = Papa.unparse(rows, { header: true })
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `products-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportToExcel = () => {
    const rows = table.getFilteredRowModel().rows.map(r => r.original)
    const worksheet = XLSX.utils.json_to_sheet(rows)
    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products')
    XLSX.writeFile(workbook, `products-${new Date().toISOString().split('T')[0]}.xlsx`)
  }

  return (
    <div>
      <div className='flex flex-col gap-4 border-b p-6'>
        <span className='text-foreground text-xl font-medium'>Filter</span>
        <div className='flex items-center justify-between gap-6 max-sm:flex-col'>
          <Select
            items={[
              { label: 'Status', value: 'all' },
              { label: 'Scheduled', value: 'Scheduled' },
              { label: 'Publish', value: 'Publish' },
              { label: 'Published', value: 'Published' },
              { label: 'Inactive', value: 'Inactive' }
            ]}
            value={statusFilter}
            onValueChange={val => val && setStatusFilter(val)}
          >
            <SelectTrigger className='w-full'>
              <SelectValue placeholder='Status' />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem value='all'>Status</SelectItem>
                <SelectItem value='Scheduled'>Scheduled</SelectItem>
                <SelectItem value='Publish'>Publish</SelectItem>
                <SelectItem value='Published'>Published</SelectItem>
                <SelectItem value='Inactive'>Inactive</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select
            items={[
              { label: 'Category', value: 'all' },
              { label: 'Household', value: 'Household' },
              { label: 'Office', value: 'Office' },
              { label: 'Electronics', value: 'Electronics' },
              { label: 'Shoes', value: 'Shoes' },
              { label: 'Accessories', value: 'Accessories' },
              { label: 'Game', value: 'Game' },
              { label: 'Energy Drinks', value: 'Energy Drinks' }
            ]}
            value={categoryFilter}
            onValueChange={val => val && setCategoryFilter(val)}
          >
            <SelectTrigger className='w-full'>
              <SelectValue placeholder='Category' />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem value='all'>Category</SelectItem>
                <SelectItem value='Household'>Household</SelectItem>
                <SelectItem value='Office'>Office</SelectItem>
                <SelectItem value='Electronics'>Electronics</SelectItem>
                <SelectItem value='Shoes'>Shoes</SelectItem>
                <SelectItem value='Accessories'>Accessories</SelectItem>
                <SelectItem value='Game'>Game</SelectItem>
                <SelectItem value='Energy Drinks'>Energy Drinks</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select
            items={[
              { label: 'Stock', value: 'all' },
              { label: 'In Stock', value: 'In_Stock' },
              { label: 'Out of Stock', value: 'Out_of_Stock' }
            ]}
            value={stockFilter}
            onValueChange={val => val && setStockFilter(val)}
          >
            <SelectTrigger className='w-full'>
              <SelectValue placeholder='Stock' />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem value='all'>Stock</SelectItem>
                <SelectItem value='In_Stock'>In Stock</SelectItem>
                <SelectItem value='Out_of_Stock'>Out of Stock</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className='flex items-center gap-4 p-6 max-sm:flex-col'>
        <div className='w-full max-w-60 sm:w-auto'>
          <Label htmlFor='product-search' className='sr-only'>
            Search
          </Label>
          <InputGroup>
            <InputGroupAddon>
              <RiSearchLine className='size-4' />
            </InputGroupAddon>
            <InputGroupInput
              id='product-search'
              placeholder='Search product'
              value={search}
              onChange={e => setSearch(e.target.value || null)}
            />
          </InputGroup>
        </div>
        <div className='flex flex-1 items-center justify-end gap-4'>
          <Select
            items={[5, 10, 25, 50, 100].map(s => ({ label: String(s), value: String(s) }))}
            value={String(table.getState().pagination.pageSize)}
            onValueChange={val => val && table.setPageSize(Number(val))}
          >
            <SelectTrigger className='w-20'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                {[5, 10, 25, 50, 100].map(s => (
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
          {!hideAdd && (
            <Link href='/products/add' className={buttonVariants()}>
              <RiAddLine className='size-4' />
              <span className='max-sm:hidden'>Add Product</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductTableToolbar
