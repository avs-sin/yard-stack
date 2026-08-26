'use client'

// React Imports
import { useEffect } from 'react'

// Third-party Imports
import type { Table } from '@tanstack/react-table'

import { RiFileExcelLine, RiFileTextLine, RiSearchLine, RiUploadLine } from '@remixicon/react'
import Papa from 'papaparse'
import * as XLSX from 'xlsx'
import { useQueryState } from 'nuqs'

// Component Imports
import { Button } from '@/components/ui/button'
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

// Type Imports
import type { Customer } from '@/types/customer'
import { customersSearchParams } from '@/lib/search-params/customers'

import AddCustomerSheet from '../add-customer-sheet'

// Props
type Props = { table: Table<Customer> }

const CustomerTableToolbar = ({ table }: Props) => {
  const [search, setSearch] = useQueryState('search', customersSearchParams.search)

  useEffect(() => {
    table.getColumn('customer')?.setFilterValue(search || undefined)
  }, [search, table])

  const exportToCSV = () => {
    const rows = table.getFilteredRowModel().rows.map(r => r.original)
    const csv = Papa.unparse(rows, { header: true })
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `customers-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportToExcel = () => {
    const rows = table.getFilteredRowModel().rows.map(r => r.original)
    const worksheet = XLSX.utils.json_to_sheet(rows)
    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Customers')
    XLSX.writeFile(workbook, `customers-${new Date().toISOString().split('T')[0]}.xlsx`)
  }

  return (
    <div className='flex items-center gap-4 p-6 max-sm:flex-col'>
      <div className='w-full max-w-60 sm:w-auto'>
        <Label htmlFor='customer-search' className='sr-only'>
          Search
        </Label>
        <InputGroup>
          <InputGroupAddon>
            <RiSearchLine className='size-4' />
          </InputGroupAddon>
          <InputGroupInput
            id='customer-search'
            placeholder='Search User'
            value={search}
            onChange={e => setSearch(e.target.value || null)}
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
        <AddCustomerSheet />
      </div>
    </div>
  )
}

export default CustomerTableToolbar
