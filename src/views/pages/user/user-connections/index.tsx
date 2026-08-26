'use client'

// Third-party Imports
import { RiMailLine, RiMoreFill, RiUserAddLine, RiUserFollowLine } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import UserHeader from '@/views/pages/user/shared/user-header'

type SkillBadge = { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }

type Connection = {
  name: string
  role: string
  avatar: string
  fallback: string
  connected: boolean
  skills: SkillBadge[]
  projects: string
  tasks: string
  connections: string
}

const connections: Connection[] = [
  {
    name: 'Jane Smith',
    role: 'React Developer',
    avatar: '/images/avatars/2.webp',
    fallback: 'JS',
    connected: true,
    skills: [
      { label: 'React', variant: 'default' },
      { label: 'MUI', variant: 'secondary' }
    ],
    projects: '18',
    tasks: '834',
    connections: '129'
  },
  {
    name: 'Mark Gilbert',
    role: 'UI Designer',
    avatar: '/images/avatars/3.webp',
    fallback: 'MG',
    connected: true,
    skills: [
      { label: 'Figma', variant: 'secondary' },
      { label: 'Sketch', variant: 'outline' }
    ],
    projects: '18',
    tasks: '834',
    connections: '129'
  },
  {
    name: 'Eugenia Parsons',
    role: 'Developer',
    avatar: '/images/avatars/4.webp',
    fallback: 'EP',
    connected: false,
    skills: [
      { label: 'Angular', variant: 'destructive' },
      { label: 'React', variant: 'secondary' }
    ],
    projects: '112',
    tasks: '23.1k',
    connections: '1.28k'
  },
  {
    name: 'Francis Byrd',
    role: 'Developer',
    avatar: '/images/avatars/5.webp',
    fallback: 'FB',
    connected: false,
    skills: [
      { label: 'React', variant: 'default' },
      { label: 'HTML', variant: 'secondary' }
    ],
    projects: '32',
    tasks: '1.25k',
    connections: '890'
  },
  {
    name: 'Leon Lucas',
    role: 'UI/UX Designer',
    avatar: '/images/avatars/6.webp',
    fallback: 'LL',
    connected: false,
    skills: [
      { label: 'Figma', variant: 'secondary' },
      { label: 'Sketch', variant: 'outline' },
      { label: 'Photoshop', variant: 'default' }
    ],
    projects: '86',
    tasks: '12.4k',
    connections: '890'
  },
  {
    name: 'Jayden Rogers',
    role: 'Full Stack Developer',
    avatar: '/images/avatars/7.webp',
    fallback: 'JR',
    connected: true,
    skills: [
      { label: 'React', variant: 'secondary' },
      { label: 'Angular', variant: 'destructive' },
      { label: 'Node.js', variant: 'default' }
    ],
    projects: '244',
    tasks: '23.8k',
    connections: '2.14k'
  }
]

const UserConnectionsView = () => {
  return (
    <UserHeader>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3'>
        {connections.map(conn => (
          <Card key={conn.name} className='relative overflow-visible'>
            <div className='absolute inset-e-3 top-3'>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant='ghost' size='icon' className='size-8 rounded-full' />}>
                  <RiMoreFill className='size-4' />
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end' className='w-fit'>
                  <DropdownMenuItem className='text-nowrap'>Share connection</DropdownMenuItem>
                  <DropdownMenuItem className='text-nowrap'>Block connection</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className='text-destructive'>Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <CardContent className='flex flex-col items-center gap-6 pt-12'>
              <Avatar className='size-24'>
                <AvatarImage src={conn.avatar} alt={conn.name} />
                <AvatarFallback>{conn.fallback}</AvatarFallback>
              </Avatar>
              <div className='text-center'>
                <p className='text-base font-medium'>{conn.name}</p>
                <p className='text-muted-foreground text-sm'>{conn.role}</p>
              </div>
              <div className='flex flex-wrap items-center justify-center gap-2'>
                {conn.skills.map(skill => (
                  <Badge key={skill.label} variant={skill.variant}>
                    {skill.label}
                  </Badge>
                ))}
              </div>
              <div className='flex w-full items-center justify-evenly gap-4'>
                <div className='text-center'>
                  <p className='text-lg font-medium'>{conn.projects}</p>
                  <p className='text-muted-foreground text-sm'>Projects</p>
                </div>
                <div className='text-center'>
                  <p className='text-lg font-medium'>{conn.tasks}</p>
                  <p className='text-muted-foreground text-sm'>Tasks</p>
                </div>
                <div className='text-center'>
                  <p className='text-lg font-medium'>{conn.connections}</p>
                  <p className='text-muted-foreground text-sm'>Connections</p>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <Button variant={conn.connected ? 'default' : 'outline'} size='sm'>
                  {conn.connected ? (
                    <>
                      <RiUserFollowLine className='size-4' />
                      Connected
                    </>
                  ) : (
                    <>
                      <RiUserAddLine className='size-4' />
                      Connect
                    </>
                  )}
                </Button>
                <Button variant='secondary' size='icon' className='size-9'>
                  <RiMailLine className='size-4' />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </UserHeader>
  )
}

export default UserConnectionsView
