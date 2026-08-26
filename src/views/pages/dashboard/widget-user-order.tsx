'use client'

// Third-party Imports
import { RiArchiveLine, RiTruckLine, RiInboxUnarchiveLine, RiMoreLine } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { getPortalInitials, getPortalRoleLabel } from '@/lib/caseflow-brand'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import { getDashboardFulfillmentTabs, getDashboardOrderCount } from '@/fake-db/caseflow/dashboard-fixtures'

const listItems = ['Share', 'Update', 'Refresh']

const tabIcons = {
  packed: <RiArchiveLine />,
  shipped: <RiTruckLine />,
  received: <RiInboxUnarchiveLine />
} as const

const tabs = getDashboardFulfillmentTabs().map(tab => ({
  ...tab,
  icon: tabIcons[tab.value as keyof typeof tabIcons]
}))

const UserOrderCard = ({ className }: { className?: string }) => {
  const { session } = useCaseflowSession()
  const initials = getPortalInitials(session?.role)
  const roleLabel = getPortalRoleLabel(session?.role)

  return (
    <Card className={className}>
      <CardHeader className='flex justify-between'>
        <div className='flex items-center gap-2'>
          <Avatar className='size-9.5 rounded-lg after:rounded-[inherit]'>
            <AvatarFallback className='rounded-lg text-xs'>{initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col gap-1'>
            <span className='text-xl font-medium'>@sk</span>
            <span className='text-muted-foreground text-sm'>{roleLabel}</span>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant='ghost' size='icon' className='text-muted-foreground size-6 rounded-full' />}
          >
            <RiMoreLine />
            <span className='sr-only'>Menu</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuGroup>
              {listItems.map((item, index) => (
                <DropdownMenuItem key={index}>{item}</DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <Separator />
      </CardContent>
      <CardContent className='flex flex-1 flex-col gap-6'>
        <div className='flex flex-1 flex-col gap-2'>
          <div className='flex items-baseline gap-1'>
            <span className='text-2xl font-medium'>{getDashboardOrderCount()}</span>
            <span className='text-muted-foreground text-sm'>Orders</span>
          </div>
          <Tabs defaultValue='packed' className='flex-1 justify-between gap-6'>
            <TabsList className='w-full'>
              {tabs.map(({ icon, name, value }) => (
                <TabsTrigger key={value} value={value} className='flex items-center gap-1 px-1.5'>
                  {icon}
                  <span className='max-sm:hidden'>{name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map(tab => (
              <TabsContent key={tab.value} value={tab.value} className='flex flex-col justify-evenly gap-6'>
                {tab.contentData?.map((item, index) => (
                  <div key={index} className='space-y-2'>
                    <div className='flex items-center justify-between'>
                      <span className='text-base'>{item.label}</span>
                      <span className='text-muted-foreground text-sm'>{item.value}</span>
                    </div>
                    <Progress value={item.progress} className='**:data-[slot=progress-track]:h-2' />
                  </div>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

export default UserOrderCard
