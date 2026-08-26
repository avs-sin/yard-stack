'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Image from 'next/image'

// Third-party Imports
import type { ColumnDef, ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'

import { RiCalendar2Line, RiMore2Line } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Progress } from '@/components/ui/progress'

import ProjectsDataTable from './projects-data-table'
import ProjectsTablePagination from './projects-pagination'
import ProjectsTableToolbar from './projects-toolbar'

export type ProfileProject = {
  name: string
  date: string
  logo: string
  leader: string
  team: number[]
  extra: number
  progress: number
}

const allProjects: ProfileProject[] = [
  {
    name: 'Admin Template',
    date: '06 Oct 2021',
    logo: '/images/brands/vue-label.webp',
    leader: 'Genevra',
    team: [1, 3, 5],
    extra: 9,
    progress: 100
  },
  {
    name: 'Website SEO',
    date: '10 May 2021',
    logo: '/images/brands/react-label.webp',
    leader: 'Eileen',
    team: [1, 2, 4],
    extra: 3,
    progress: 45
  },
  {
    name: 'Angular APIs',
    date: '17 June 2021',
    logo: '/images/brands/xd-label.webp',
    leader: 'Richardo',
    team: [7, 8, 9],
    extra: 0,
    progress: 65
  },
  {
    name: 'Crypto Admin',
    date: '29 Sept 2021',
    logo: '/images/brands/html-label.webp',
    leader: 'Allyson',
    team: [10, 1, 2],
    extra: 0,
    progress: 36
  },
  {
    name: 'IOS App Design',
    date: '19 Apr 2021',
    logo: '/images/brands/sketch-label.webp',
    leader: 'Merline',
    team: [3, 4, 5],
    extra: 0,
    progress: 56
  },
  {
    name: 'Figma Dashboard',
    date: '12 Jan 2022',
    logo: '/images/brands/figma-label.webp',
    leader: 'Harmonia',
    team: [6, 7],
    extra: 0,
    progress: 87
  },
  {
    name: 'Logo Design',
    date: '08 Mar 2021',
    logo: '/images/brands/social-label.webp',
    leader: 'Leon',
    team: [8, 9, 10],
    extra: 0,
    progress: 34
  },
  {
    name: 'React Project',
    date: '22 Feb 2021',
    logo: '/images/brands/react-label.webp',
    leader: 'Kyle',
    team: [1, 2, 3],
    extra: 0,
    progress: 72
  },
  {
    name: 'Vue Admin',
    date: '15 Nov 2021',
    logo: '/images/brands/vue-label.webp',
    leader: 'Diana',
    team: [4, 5, 6],
    extra: 0,
    progress: 59
  },
  {
    name: 'Mobile App',
    date: '01 Dec 2021',
    logo: '/images/brands/support-label.webp',
    leader: 'Marcus',
    team: [7, 8, 9],
    extra: 0,
    progress: 43
  }
]

const columns: ColumnDef<ProfileProject>[] = [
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
    accessorKey: 'name',
    header: 'Project',
    size: 200,
    cell: ({ row }) => (
      <div className='flex items-center gap-3'>
        <div className='relative size-9 shrink-0 overflow-hidden rounded-md'>
          <Image src={row.original.logo} alt={row.original.name} fill sizes='36px' className='object-contain' />
        </div>
        <div>
          <p className='text-sm font-medium'>{row.original.name}</p>
          <p className='text-muted-foreground flex items-center gap-1 text-xs'>
            <RiCalendar2Line className='size-3' />
            {row.original.date}
          </p>
        </div>
      </div>
    )
  },
  {
    accessorKey: 'leader',
    header: 'Leader',
    size: 110,
    cell: ({ row }) => <span className='text-sm'>{row.original.leader}</span>
  },
  {
    accessorKey: 'team',
    header: 'Team',
    size: 120,
    enableSorting: false,
    cell: ({ row }) => (
      <AvatarGroup>
        {row.original.team.map(n => (
          <Avatar key={n}>
            <AvatarImage src={`/images/avatars/${n}.webp`} alt={`Member ${n}`} />
            <AvatarFallback className='text-[10px]'>{n}</AvatarFallback>
          </Avatar>
        ))}
        {row.original.extra > 0 && <AvatarGroupCount>+{row.original.extra}</AvatarGroupCount>}
      </AvatarGroup>
    )
  },
  {
    accessorKey: 'progress',
    header: 'Progress',
    size: 180,
    cell: ({ row }) => (
      <div className='flex items-center gap-2'>
        <Progress value={row.original.progress} className='h-1.5 flex-1' />
        <span className='text-muted-foreground w-9 shrink-0 text-right text-xs'>{row.original.progress}%</span>
      </div>
    )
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
          <DropdownMenuGroup>
            <DropdownMenuItem>Details</DropdownMenuItem>
            <DropdownMenuItem>Archive</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem className='text-destructive'>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
]

const ProjectsListTable = () => {
  // States
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 7 })

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: allProjects,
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
    <Card className='gap-0'>
      <CardHeader className='border-b'>
        <CardTitle className='text-base'>Projects List</CardTitle>
      </CardHeader>
      <ProjectsTableToolbar table={table} />
      <div className='overflow-x-auto'>
        <ProjectsDataTable table={table} columnCount={columns.length} />
      </div>
      <ProjectsTablePagination table={table} />
    </Card>
  )
}

export default ProjectsListTable
