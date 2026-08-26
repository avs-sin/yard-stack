'use client'

// Third-party Imports
import type { Table } from '@tanstack/react-table'

import { RiSearchLine } from '@remixicon/react'

// Component Imports
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import type { ProfileProject } from './projects-table'

// Props
type Props = { table: Table<ProfileProject> }

const ProjectsTableToolbar = ({ table }: Props) => {
  return (
    <div className='flex items-center justify-between gap-3 p-6 max-sm:flex-col'>
      <div className='flex items-center gap-2'>
        <span className='text-muted-foreground text-sm'>Show</span>
        <Select
          items={[5, 7, 10, 25].map(s => ({ label: String(s), value: String(s) }))}
          value={String(table.getState().pagination.pageSize)}
          onValueChange={val => val && table.setPageSize(Number(val))}
        >
          <SelectTrigger className='w-20'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {[5, 7, 10, 25].map(s => (
                <SelectItem key={s} value={String(s)}>
                  {s}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className='w-52'>
        <Label htmlFor='projects-search' className='sr-only'>
          Search
        </Label>
        <InputGroup>
          <InputGroupAddon>
            <RiSearchLine className='size-4' />
          </InputGroupAddon>
          <InputGroupInput
            id='projects-search'
            placeholder='Search project'
            value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
            onChange={e => table.getColumn('name')?.setFilterValue(e.target.value)}
          />
        </InputGroup>
      </div>
    </div>
  )
}

export default ProjectsTableToolbar
