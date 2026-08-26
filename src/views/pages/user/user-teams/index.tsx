'use client'

// Third-party Imports
import { RiMoreFill, RiStarLine } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import UserHeader from '@/views/pages/user/shared/user-header'

type Team = {
  name: string
  logoColor: string
  logoLabel: string
  description: string
  avatars: string[]
  extra: number
  badges: { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }[]
}

const teams: Team[] = [
  {
    name: 'React Developers',
    logoColor: 'bg-cyan-100 text-cyan-600',
    logoLabel: 'R',
    description:
      "We don't make assumptions about the rest of your technology stack, so you can develop new features without worrying about compatibility.",
    avatars: ['/images/avatars/1.webp', '/images/avatars/3.webp', '/images/avatars/5.webp'],
    extra: 9,
    badges: [
      { label: 'React', variant: 'default' },
      { label: 'MUI', variant: 'secondary' }
    ]
  },
  {
    name: 'Vue.js Dev Team',
    logoColor: 'bg-green-100 text-green-600',
    logoLabel: 'V',
    description:
      'The development of Vue and its ecosystem is guided by an international team, some of whom have chosen to work remotely.',
    avatars: ['/images/avatars/2.webp', '/images/avatars/4.webp', '/images/avatars/6.webp'],
    extra: 4,
    badges: [
      { label: 'Vuejs', variant: 'default' },
      { label: 'Developer', variant: 'destructive' }
    ]
  },
  {
    name: 'Creative Designers',
    logoColor: 'bg-purple-100 text-purple-600',
    logoLabel: 'C',
    description:
      'A design or product team is more than just the people on it. A team includes the people, the roles they play.',
    avatars: ['/images/avatars/7.webp', '/images/avatars/3.webp', '/images/avatars/9.webp'],
    extra: 2,
    badges: [
      { label: 'Sketch', variant: 'outline' },
      { label: 'XD', variant: 'destructive' }
    ]
  },
  {
    name: 'Support Team',
    logoColor: 'bg-blue-100 text-blue-600',
    logoLabel: 'S',
    description:
      'Support your team. Your customer support team is fielding the good, the bad, and the ugly day in out.',
    avatars: ['/images/avatars/4.webp', '/images/avatars/9.webp', '/images/avatars/5.webp'],
    extra: 7,
    badges: [{ label: 'Zendesk', variant: 'secondary' }]
  },
  {
    name: 'Digital Marketing',
    logoColor: 'bg-sky-100 text-sky-600',
    logoLabel: 'D',
    description:
      'Digital marketing refers to advertising delivered through digital channels such as search engines, websites, social media, email, and mobile apps.',
    avatars: ['/images/avatars/3.webp', '/images/avatars/5.webp', '/images/avatars/10.webp'],
    extra: 0,
    badges: [
      { label: 'Twitter', variant: 'default' },
      { label: 'Email', variant: 'default' }
    ]
  },
  {
    name: 'Event',
    logoColor: 'bg-orange-100 text-orange-600',
    logoLabel: 'E',
    description:
      'Event is defined as a particular contest which is part of a program of contests. An example of an event is a hackathon.',
    avatars: ['/images/avatars/10.webp', '/images/avatars/6.webp', '/images/avatars/3.webp'],
    extra: 2,
    badges: [{ label: 'Hubilo', variant: 'default' }]
  },
  {
    name: 'Figma Resources',
    logoColor: 'bg-pink-100 text-pink-600',
    logoLabel: 'F',
    description:
      'Explore, install, use, and remix thousands of plugins and files published to the Figma Community by designers.',
    avatars: ['/images/avatars/5.webp', '/images/avatars/8.webp'],
    extra: 0,
    badges: [
      { label: 'UI/UX', variant: 'default' },
      { label: 'Figma', variant: 'outline' }
    ]
  },
  {
    name: 'Native Mobile App',
    logoColor: 'bg-cyan-100 text-cyan-600',
    logoLabel: 'N',
    description: "React Native lets you create truly native apps and doesn't compromise your users' experiences.",
    avatars: ['/images/avatars/2.webp', '/images/avatars/5.webp', '/images/avatars/6.webp'],
    extra: 0,
    badges: [{ label: 'React', variant: 'default' }]
  },
  {
    name: 'Only Beginners',
    logoColor: 'bg-amber-100 text-amber-600',
    logoLabel: 'O',
    description: 'Learn the basics of how websites work, front-end vs back-end, and using a code editor.',
    avatars: ['/images/avatars/10.webp', '/images/avatars/3.webp', '/images/avatars/5.webp'],
    extra: 8,
    badges: [
      { label: 'CSS', variant: 'secondary' },
      { label: 'HTML', variant: 'default' }
    ]
  }
]

const UserTeamsView = () => {
  return (
    <UserHeader>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3'>
        {teams.map(team => (
          <Card key={team.name}>
            <CardHeader className='flex flex-row items-center justify-between pb-4'>
              <div className='flex items-center gap-2'>
                <Avatar className='size-10 rounded-full'>
                  <AvatarFallback className={team.logoColor}>{team.logoLabel}</AvatarFallback>
                </Avatar>
                <h5 className='text-base font-medium'>{team.name}</h5>
              </div>
              <div className='flex items-center'>
                <Button variant='ghost' size='icon' className='size-8 rounded-full'>
                  <RiStarLine className='size-4' />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant='ghost' size='icon' className='size-8 rounded-full' />}>
                    <RiMoreFill className='size-4' />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuItem>Rename Team</DropdownMenuItem>
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Add to favorites</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className='text-destructive'>Delete Team</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className='space-y-4'>
              <p className='text-muted-foreground line-clamp-2 text-sm'>{team.description}</p>
              <div className='flex items-center justify-between'>
                <AvatarGroup>
                  {team.avatars.map((src, i) => (
                    <Avatar key={i}>
                      <AvatarImage src={src} alt='avatar' />
                      <AvatarFallback className='text-xs'>U</AvatarFallback>
                    </Avatar>
                  ))}
                  {team.extra > 0 && <AvatarGroupCount>+{team.extra}</AvatarGroupCount>}
                </AvatarGroup>
                <div className='flex items-center gap-1'>
                  {team.badges.map(badge => (
                    <Badge key={badge.label} variant={badge.variant}>
                      {badge.label}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </UserHeader>
  )
}

export default UserTeamsView
