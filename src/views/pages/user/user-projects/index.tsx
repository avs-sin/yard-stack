'use client'

// Third-party Imports
import { RiChat1Line, RiMoreLine } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'

import UserHeader from '@/views/pages/user/shared/user-header'

type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline'

interface ProjectMember {
  avatar: string
  name: string
}

interface Project {
  name: string
  client: string
  logo: string
  logoFallback: string
  budget: string
  budgetSpent: string
  startDate: string
  deadline: string
  description: string
  allHours: string
  daysLeft: number
  daysLeftVariant: BadgeVariant
  taskDone: number
  taskTotal: number
  progress: number
  members: ProjectMember[]
  memberCount: string
  chatCount: number
}

const projects: Project[] = [
  {
    name: 'Social Banners',
    client: 'Christian Jimenez',
    logo: '/images/brands/social-label.webp',
    logoFallback: 'SB',
    budget: '$24.8k',
    budgetSpent: '$18.2k',
    startDate: '14/2/21',
    deadline: '28/2/22',
    description: 'We are Consulting, Software Development and Web Development Services.',
    allHours: '380/244',
    daysLeft: 28,
    daysLeftVariant: 'default',
    taskDone: 290,
    taskTotal: 344,
    progress: 95,
    members: [
      { avatar: '/images/avatars/1.webp', name: 'Maya Singh' },
      { avatar: '/images/avatars/3.webp', name: 'Jasmine Rivera' },
      { avatar: '/images/avatars/5.webp', name: 'Elliot Chen' }
    ],
    memberCount: '280',
    chatCount: 15
  },
  {
    name: 'Admin Template',
    client: 'Jeffrey Phillips',
    logo: '/images/brands/react-label.webp',
    logoFallback: 'AT',
    budget: '$2.4k',
    budgetSpent: '1.8k',
    startDate: '18/8/21',
    deadline: '21/6/22',
    description:
      "Time is our most valuable asset, that's why we want to help you save it by creating a streamlined workflow.",
    allHours: '98/135',
    daysLeft: 15,
    daysLeftVariant: 'secondary',
    taskDone: 12,
    taskTotal: 90,
    progress: 42,
    members: [
      { avatar: '/images/avatars/2.webp', name: 'Maya Singh' },
      { avatar: '/images/avatars/4.webp', name: 'Jasmine Rivera' },
      { avatar: '/images/avatars/6.webp', name: 'Elliot Chen' }
    ],
    memberCount: '1.1k',
    chatCount: 236
  },
  {
    name: 'App Design',
    client: 'Ricky McDonald',
    logo: '/images/brands/vue-label.webp',
    logoFallback: 'AD',
    budget: '$980',
    budgetSpent: '$420',
    startDate: '24/7/21',
    deadline: '8/10/21',
    description: 'App design combines the user interface (UI) and user experience (UX).',
    allHours: '880/421',
    daysLeft: 45,
    daysLeftVariant: 'destructive',
    taskDone: 22,
    taskTotal: 140,
    progress: 68,
    members: [
      { avatar: '/images/avatars/7.webp', name: 'Maya Singh' },
      { avatar: '/images/avatars/8.webp', name: 'Jasmine Rivera' },
      { avatar: '/images/avatars/9.webp', name: 'Elliot Chen' }
    ],
    memberCount: '458',
    chatCount: 98
  },
  {
    name: 'Create Website',
    client: 'Hulda Wright',
    logo: '/images/brands/html-label.webp',
    logoFallback: 'CW',
    budget: '$8.5k',
    budgetSpent: '$2.43k',
    startDate: '10/2/19',
    deadline: '12/9/22',
    description:
      'Your domain name should reflect your products or services so that your audience can easily understand what you offer.',
    allHours: '1.2k/820',
    daysLeft: 126,
    daysLeftVariant: 'secondary',
    taskDone: 237,
    taskTotal: 420,
    progress: 72,
    members: [
      { avatar: '/images/avatars/4.webp', name: 'Maya Singh' },
      { avatar: '/images/avatars/6.webp', name: 'Jasmine Rivera' },
      { avatar: '/images/avatars/8.webp', name: 'Elliot Chen' }
    ],
    memberCount: '137',
    chatCount: 120
  },
  {
    name: 'Figma Dashboard',
    client: 'Jerry Greene',
    logo: '/images/brands/figma-label.webp',
    logoFallback: 'FD',
    budget: '$52.7k',
    budgetSpent: '$28.4k',
    startDate: '12/12/20',
    deadline: '25/12/21',
    description:
      'Use this template to organize your design project. Some of the key features are collaboration tools, version control, and customizable workflows.',
    allHours: '142/420',
    daysLeft: 5,
    daysLeftVariant: 'destructive',
    taskDone: 29,
    taskTotal: 285,
    progress: 35,
    members: [
      { avatar: '/images/avatars/2.webp', name: 'Maya Singh' },
      { avatar: '/images/avatars/7.webp', name: 'Jasmine Rivera' },
      { avatar: '/images/avatars/10.webp', name: 'Elliot Chen' }
    ],
    memberCount: '82',
    chatCount: 20
  },
  {
    name: 'Logo Design',
    client: 'Olive Strickland',
    logo: '/images/brands/xd-label.webp',
    logoFallback: 'LD',
    budget: '$1.3k',
    budgetSpent: '$655',
    startDate: '17/8/21',
    deadline: '02/11/21',
    description: 'Premium logo designs created by top logo designers. Create the branding of business.',
    allHours: '580/445',
    daysLeft: 4,
    daysLeftVariant: 'default',
    taskDone: 290,
    taskTotal: 290,
    progress: 100,
    members: [
      { avatar: '/images/avatars/5.webp', name: 'Maya Singh' },
      { avatar: '/images/avatars/9.webp', name: 'Jasmine Rivera' },
      { avatar: '/images/avatars/10.webp', name: 'Elliot Chen' }
    ],
    memberCount: '16',
    chatCount: 37
  }
]

const UserProjectsView = () => {
  return (
    <UserHeader>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3'>
        {projects.map(project => (
          <Card key={project.name} className='flex flex-col'>
            {/* Card Header */}
            <CardHeader className='flex flex-row items-start justify-between gap-4'>
              <div className='flex items-center gap-4'>
                <Avatar className='size-10 rounded-full'>
                  <AvatarImage src={project.logo} alt={`${project.name} logo`} />
                  <AvatarFallback className='rounded-full text-xs font-semibold'>{project.logoFallback}</AvatarFallback>
                </Avatar>
                <div>
                  <h5 className='text-base leading-tight font-medium'>{project.name}</h5>
                  <p className='text-muted-foreground text-sm'>
                    <span className='font-medium'>Client:</span> {project.client}
                  </p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant='ghost'
                      size='icon'
                      className='size-8 shrink-0 rounded-full'
                      aria-label='Project options'
                    >
                      <RiMoreLine className='size-4' />
                    </Button>
                  }
                />
                <DropdownMenuContent align='end' className='min-w-48'>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Rename Team</DropdownMenuItem>
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Add to favorites</DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem variant='destructive'>Leave Project</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>

            {/* Card Body */}
            <CardContent className='flex flex-col gap-4'>
              <div className='flex flex-wrap items-start justify-between gap-2'>
                <div className='bg-muted rounded-md px-3 py-2'>
                  <p className='mb-1 text-sm'>
                    <span className='font-medium'>{project.budget}</span>
                    <span className='text-muted-foreground'> / {project.budgetSpent}</span>
                  </p>
                  <p className='text-muted-foreground text-xs'>Total Budget</p>
                </div>
                <div className='text-sm'>
                  <p className='mb-1'>
                    <span className='font-medium'>Start Date:</span>{' '}
                    <span className='text-muted-foreground'>{project.startDate}</span>
                  </p>
                  <p>
                    <span className='font-medium'>Deadline:</span>{' '}
                    <span className='text-muted-foreground'>{project.deadline}</span>
                  </p>
                </div>
              </div>
              <p className='text-muted-foreground line-clamp-2 text-sm'>{project.description}</p>
            </CardContent>

            <Separator />

            {/* Card Footer */}
            <CardFooter className='flex flex-col gap-4'>
              <div className='flex w-full flex-wrap items-center justify-between gap-2'>
                <p className='text-sm'>
                  <span className='font-medium'>All Hours:</span>{' '}
                  <span className='text-muted-foreground'>{project.allHours}</span>
                </p>
                <Badge variant={project.daysLeftVariant}>{project.daysLeft} Days left</Badge>
              </div>

              <div className='w-full space-y-1.5'>
                <div className='flex items-center justify-between text-xs'>
                  <span className='text-muted-foreground'>
                    Task: {project.taskDone}/{project.taskTotal}
                  </span>
                  <span className='text-muted-foreground'>{project.progress}% Completed</span>
                </div>
                <Progress value={project.progress} className='h-2' />
              </div>

              <div className='flex w-full items-center'>
                <AvatarGroup className='me-3'>
                  {project.members.map(member => (
                    <Avatar key={member.name} title={member.name}>
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback className='text-xs'>
                        {member.name
                          .split(' ')
                          .map(n => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </AvatarGroup>
                <span className='text-muted-foreground text-xs'>{project.memberCount} Members</span>
                <div className='text-muted-foreground ms-auto flex items-center gap-1'>
                  <RiChat1Line className='size-4' />
                  <span className='text-xs'>{project.chatCount}</span>
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </UserHeader>
  )
}

export default UserProjectsView
