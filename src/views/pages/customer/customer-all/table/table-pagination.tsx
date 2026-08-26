'use client'

// Third-party Imports
import type { Table } from '@tanstack/react-table'

import { RiArrowLeftSLine, RiArrowRightSLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from '@/components/ui/pagination'

// Hook Imports
import { usePagination } from '@/hooks/use-pagination'
import { useMediaQuery } from '@/hooks/use-media-query'

// Type Imports
import type { Customer } from '@/types/customer'

// Props
type Props = { table: Table<Customer> }

const CustomerTablePagination = ({ table }: Props) => {
  // Hooks
  const isMobile = useMediaQuery('(max-width: 639px)')

  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage: table.getState().pagination.pageIndex + 1,
    totalPages: table.getPageCount(),
    paginationItemsToDisplay: isMobile ? 1 : 3
  })

  return (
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
              aria-label='Go to previous page'
              className='disabled:pointer-events-none disabled:opacity-50'
            >
              <RiArrowLeftSLine className='size-4' />
            </Button>
          </PaginationItem>
          {pages[0] > 1 && (
            <PaginationItem>
              <Button
                size='icon'
                variant={table.getState().pagination.pageIndex === 0 ? 'default' : 'ghost'}
                onClick={() => table.setPageIndex(0)}
              >
                1
              </Button>
            </PaginationItem>
          )}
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
                  aria-current={isActive ? 'page' : undefined}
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
          {pages[pages.length - 1] < table.getPageCount() && (
            <PaginationItem>
              <Button
                size='icon'
                variant={table.getState().pagination.pageIndex === table.getPageCount() - 1 ? 'default' : 'ghost'}
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              >
                {table.getPageCount()}
              </Button>
            </PaginationItem>
          )}
          <PaginationItem>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              aria-label='Go to next page'
              className='disabled:pointer-events-none disabled:opacity-50'
            >
              <RiArrowRightSLine className='size-4' />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export default CustomerTablePagination
