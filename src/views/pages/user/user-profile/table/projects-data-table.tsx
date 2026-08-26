'use client'

// Third-party Imports
import type { Table } from '@tanstack/react-table'
import { flexRender } from '@tanstack/react-table'

import { RiArrowDownSLine, RiArrowUpSLine } from '@remixicon/react'

// Component Imports
import { Table as UiTable, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Util Imports
import { cn } from '@/lib/utils'

import type { ProfileProject } from './projects-table'

// Props
type Props = {
  table: Table<ProfileProject>
  columnCount: number
}

const ProjectsDataTable = ({ table, columnCount }: Props) => {
  return (
    <UiTable>
      <TableHeader>
        {table.getHeaderGroups().map(hg => (
          <TableRow key={hg.id} className='border-t'>
            {hg.headers.map(header => (
              <TableHead
                key={header.id}
                style={{ width: `${header.getSize()}px` }}
                className='text-muted-foreground first:pl-6 last:px-6'
              >
                {header.isPlaceholder ? null : header.column.getCanSort() ? (
                  <div
                    className={cn('flex cursor-pointer items-center gap-1 select-none')}
                    onClick={header.column.getToggleSortingHandler()}
                    tabIndex={0}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        header.column.getToggleSortingHandler()?.(e)
                      }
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
        {table.getRowModel().rows.length ? (
          table.getRowModel().rows.map(row => (
            <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id} className='py-3 first:pl-6 last:px-6'>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={columnCount} className='h-24 text-center'>
              No results.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </UiTable>
  )
}

export default ProjectsDataTable
