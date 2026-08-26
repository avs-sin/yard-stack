'use client'

// Third-party Imports
import {
  RiCheckLine,
  RiFilePdfLine,
  RiMailLine,
  RiMapPinLine,
  RiMoreFill,
  RiPhoneLine,
  RiTranslate2,
  RiUserFollowLine,
  RiUserLine,
  RiUserUnfollowLine,
  RiVipCrownLine,
  RiWechatLine
} from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import {
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineHeading,
  TimelineItem,
  TimelineLine
} from '@/components/ui/timeline'

import UserHeader from '@/views/pages/user/shared/user-header'

import ProjectsListTable from './table/projects-table'

// ─── About / Contacts / Teams / Overview data ─────────────────────────────────

const aboutItems = [
  { icon: RiUserLine, label: 'Full Name:', value: 'John Doe' },
  { icon: RiCheckLine, label: 'Status:', value: 'Active' },
  { icon: RiVipCrownLine, label: 'Role:', value: 'Developer' },
  { icon: RiMapPinLine, label: 'Country:', value: 'USA' },
  { icon: RiTranslate2, label: 'Languages:', value: 'English' }
]

const contactItems = [
  { icon: RiPhoneLine, label: 'Contact:', value: '(123) 456-7890' },
  { icon: RiWechatLine, label: 'Skype:', value: 'john.doe' },
  { icon: RiMailLine, label: 'Email:', value: 'john.doe@example.com' }
]

const aboutTeams = [
  { name: 'Backend Developer', members: '126 Members' },
  { name: 'React Developer', members: '98 Members' }
]

const overviewItems = [
  { icon: RiPhoneLine, label: 'Task Compiled:', value: '13.5k' },
  { icon: RiCheckLine, label: 'Projects Compiled:', value: '146' },
  { icon: RiUserLine, label: 'Connections:', value: '897' }
]

// ─── Activity Timeline data ───────────────────────────────────────────────────

type TimelineColor = 'primary' | 'success' | 'info'

interface ActivityItem {
  color: TimelineColor
  title: string
  time: string
  body: React.ReactNode
}

const activityItems: ActivityItem[] = [
  {
    color: 'primary',
    title: '12 Invoices have been paid',
    time: '12 mins ago',
    body: (
      <div>
        <p className='text-muted-foreground mb-2 text-sm'>Invoices have been paid to the company</p>
        <Button variant='secondary' size='sm' className='gap-1.5'>
          <RiFilePdfLine className='text-destructive size-4' />
          invoices.pdf
        </Button>
      </div>
    )
  },
  {
    color: 'success',
    title: 'Client meeting',
    time: '45 mins ago',
    body: (
      <div>
        <p className='text-muted-foreground mb-2 text-sm'>Project meeting with john @10:15am</p>
        <div className='flex items-center gap-2'>
          <Avatar className='size-8'>
            <AvatarImage src='/images/avatars/1.webp' alt='Lester McCarthy' />
            <AvatarFallback>LM</AvatarFallback>
          </Avatar>
          <div className='text-sm'>
            <p className='font-medium'>Lester McCarthy (Client)</p>
            <p className='text-muted-foreground'>CEO of ThemeSelection</p>
          </div>
        </div>
      </div>
    )
  },
  {
    color: 'info',
    title: 'Create a new project for client',
    time: '2 days ago',
    body: (
      <div>
        <p className='text-muted-foreground mb-2 text-sm'>6 team members in a project</p>
        <AvatarGroup>
          {[1, 2, 4].map(n => (
            <Avatar key={n}>
              <AvatarImage src={`/images/avatars/${n}.webp`} alt={`Avatar ${n}`} />
              <AvatarFallback>{n}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </div>
    )
  }
]

const timelineColorMap: Record<TimelineColor, { ring: string; dot: string }> = {
  primary: { ring: 'bg-primary/20', dot: 'bg-primary' },
  success: { ring: 'bg-green-500/20', dot: 'bg-green-500' },
  info: { ring: 'bg-blue-500/20', dot: 'bg-blue-500' }
}

// ─── Connections data ─────────────────────────────────────────────────────────

const connections = [
  { name: 'Cecilia Payne', count: '45 Connections', avatar: '/images/avatars/6.webp', fb: 'CP', connected: false },
  { name: 'Curtis Fletcher', count: '1.32k Connections', avatar: '/images/avatars/2.webp', fb: 'CF', connected: true },
  { name: 'Alice Stone', count: '125 Connections', avatar: '/images/avatars/3.webp', fb: 'AS', connected: true },
  { name: 'Darrell Barnes', count: '456 Connections', avatar: '/images/avatars/4.webp', fb: 'DB', connected: false },
  { name: 'Eugenia Moore', count: '1.2k Connections', avatar: '/images/avatars/5.webp', fb: 'EM', connected: false }
]

// ─── Teams data ───────────────────────────────────────────────────────────────

const teamsData = [
  {
    name: 'React Developers',
    members: '72 Members',
    logo: '/images/brands/react-label.webp',
    fb: 'RD',
    badge: 'Developer',
    badgeVariant: 'default' as const
  },
  {
    name: 'Support Team',
    members: '122 Members',
    logo: '/images/brands/support-label.webp',
    fb: 'ST',
    badge: 'Support',
    badgeVariant: 'secondary' as const
  },
  {
    name: 'UI Designers',
    members: '7 Members',
    logo: '/images/brands/figma-label.webp',
    fb: 'UD',
    badge: 'Designer',
    badgeVariant: 'outline' as const
  },
  {
    name: 'Vue.js Developers',
    members: '289 Members',
    logo: '/images/brands/vue-label.webp',
    fb: 'VD',
    badge: 'Developer',
    badgeVariant: 'destructive' as const
  },
  {
    name: 'Digital Marketing',
    members: '24 Members',
    logo: '/images/brands/social-label.webp',
    fb: 'DM',
    badge: 'Marketing',
    badgeVariant: 'secondary' as const
  }
]

// ─── Component ────────────────────────────────────────────────────────────────

const UserProfileView = () => {
  return (
    <UserHeader>
      <div className='grid grid-cols-12 gap-6'>
        {/* ── Left column ── */}
        <div className='col-span-12 space-y-6 lg:col-span-4'>
          {/* About + Contacts + Teams */}
          <Card>
            <CardContent className='space-y-6'>
              <div>
                <p className='text-muted-foreground mb-4 text-xs font-semibold tracking-widest uppercase'>About</p>
                <ul className='space-y-3'>
                  {aboutItems.map(({ icon: Icon, label, value }) => (
                    <li key={label} className='flex items-center gap-2 text-sm'>
                      <Icon className='text-muted-foreground size-4 shrink-0' />
                      <span className='font-medium'>{label}</span>
                      <span className='text-muted-foreground'>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Separator />
              <div>
                <p className='text-muted-foreground mb-4 text-xs font-semibold tracking-widest uppercase'>Contacts</p>
                <ul className='space-y-3'>
                  {contactItems.map(({ icon: Icon, label, value }) => (
                    <li key={label} className='flex items-center gap-2 text-sm'>
                      <Icon className='text-muted-foreground size-4 shrink-0' />
                      <span className='font-medium'>{label}</span>
                      <span className='text-muted-foreground'>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Separator />
              <div>
                <p className='text-muted-foreground mb-4 text-xs font-semibold tracking-widest uppercase'>Teams</p>
                <ul className='space-y-3'>
                  {aboutTeams.map(t => (
                    <li key={t.name} className='flex items-center gap-2 text-sm'>
                      <span className='font-medium'>{t.name}</span>
                      <span className='text-muted-foreground'>({t.members})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Overview */}
          <Card>
            <CardContent>
              <p className='text-muted-foreground mb-4 text-xs font-semibold tracking-widest uppercase'>Overview</p>
              <ul className='space-y-3'>
                {overviewItems.map(({ icon: Icon, label, value }) => (
                  <li key={label} className='flex items-center gap-2 text-sm'>
                    <Icon className='text-muted-foreground size-4 shrink-0' />
                    <span className='font-medium'>{label}</span>
                    <span className='text-muted-foreground'>{value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* ── Right column ── */}
        <div className='col-span-12 space-y-6 lg:col-span-8'>
          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline>
                {activityItems.map((item, index) => {
                  const isLast = index === activityItems.length - 1
                  const colors = timelineColorMap[item.color]

                  return (
                    <TimelineItem key={index} status='done' className='gap-x-0'>
                      <TimelineDot
                        status='custom'
                        className={`flex size-4.5 shrink-0 items-center justify-center rounded-full ${colors.ring}`}
                      >
                        <span className={`size-3 rounded-full ${colors.dot}`} />
                      </TimelineDot>
                      {!isLast && <TimelineLine done className='bg-muted min-h-10' />}
                      <TimelineHeading className='text-foreground flex w-full items-center justify-between pt-2.5 pb-2 pl-4 text-sm font-medium text-wrap md:text-base'>
                        {item.title}
                        <span className='text-muted-foreground text-xs font-normal text-nowrap md:text-sm'>
                          {item.time}
                        </span>
                      </TimelineHeading>
                      <TimelineContent className='flex flex-col gap-2 pb-3 pl-4'>{item.body}</TimelineContent>
                    </TimelineItem>
                  )
                })}
              </Timeline>
            </CardContent>
          </Card>

          {/* Connections & Teams */}
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
            <Card>
              <CardHeader className='flex flex-row items-center justify-between pb-2'>
                <CardTitle className='text-base'>Connections</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant='ghost' size='icon' className='size-8' />}>
                    <RiMoreFill className='size-4' />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end' className='w-fit'>
                    <DropdownMenuItem className='text-nowrap'>Share connections</DropdownMenuItem>
                    <DropdownMenuItem>Suggest edits</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Report bug</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className='space-y-4'>
                {connections.map(c => (
                  <div key={c.name} className='flex items-center gap-3'>
                    <Avatar className='size-9 shrink-0'>
                      <AvatarImage src={c.avatar} alt={c.name} />
                      <AvatarFallback>{c.fb}</AvatarFallback>
                    </Avatar>
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm font-medium'>{c.name}</p>
                      <p className='text-muted-foreground text-xs'>{c.count}</p>
                    </div>
                    <Button variant={c.connected ? 'default' : 'secondary'} size='icon' className='size-8 shrink-0'>
                      {c.connected ? (
                        <RiUserUnfollowLine className='size-4' />
                      ) : (
                        <RiUserFollowLine className='size-4' />
                      )}
                    </Button>
                  </div>
                ))}
                <Button variant='link' className='w-full text-sm'>
                  View all connections
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='flex flex-row items-center justify-between pb-2'>
                <CardTitle className='text-base'>Teams</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant='ghost' size='icon' className='size-8' />}>
                    <RiMoreFill className='size-4' />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuItem>Share teams</DropdownMenuItem>
                    <DropdownMenuItem>Suggest edits</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Report bug</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className='space-y-4'>
                {teamsData.map(t => (
                  <div key={t.name} className='flex items-center gap-3'>
                    <Avatar className='size-9 shrink-0 rounded-md'>
                      <AvatarImage src={t.logo} alt={t.name} />
                      <AvatarFallback className='rounded-md'>{t.fb}</AvatarFallback>
                    </Avatar>
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm font-medium'>{t.name}</p>
                      <p className='text-muted-foreground text-xs'>{t.members}</p>
                    </div>
                    <Badge variant={t.badgeVariant} className='shrink-0'>
                      {t.badge}
                    </Badge>
                  </div>
                ))}
                <Button variant='link' className='w-full text-sm'>
                  View all teams
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Projects List — TanStack DataTable */}
          <ProjectsListTable />
        </div>
      </div>
    </UserHeader>
  )
}

export default UserProfileView
