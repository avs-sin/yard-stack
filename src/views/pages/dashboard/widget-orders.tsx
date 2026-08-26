// Third-party Imports
import { RiMore2Line, RiUserFollowLine, RiMapPinLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineHeading,
  TimelineItem,
  TimelineLine
} from '@/components/ui/timeline'

import { getDashboardOrderTabs } from '@/fake-db/caseflow/dashboard-fixtures'

const listItems = ['Share', 'Update', 'Refresh']

const { inProgressCount, tabs } = getDashboardOrderTabs()

const OrdersCard = ({ className }: { className?: string }) => {
  return (
    <Card className={className}>
      <CardHeader className='flex justify-between'>
        <div className='flex flex-col gap-1'>
          <span className='text-lg font-semibold'>Orders</span>
          <span className='text-muted-foreground text-sm'>
            {inProgressCount} restaurant {inProgressCount === 1 ? 'delivery' : 'deliveries'} in progress
          </span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant='ghost' size='icon' className='text-muted-foreground size-6 rounded-full' />}
          >
            <RiMore2Line />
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
      <Tabs defaultValue='new' className='gap-4'>
        <TabsList variant='line' className='w-full gap-0 rounded-none border-b p-0'>
          {tabs.map(tab => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className='border-0 group-data-horizontal/tabs:after:-bottom-[0.5px]'
            >
              {tab.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map(tab => (
          <TabsContent key={tab.value} value={tab.value} className='flex flex-col gap-4'>
            {tab.content.length === 0 && (
              <p className='text-muted-foreground px-6 pb-4 text-sm'>No Tuscan Cove deliveries in this status.</p>
            )}
            {tab.content?.map((item, index) => (
              <div key={index} className='flex flex-col gap-4 pr-6 pl-2'>
                <Timeline>
                  <TimelineItem status='done' className='gap-x-4'>
                    <TimelineDot status='custom' className='mb-1.25'>
                      <RiUserFollowLine className='text-primary size-4' />
                    </TimelineDot>
                    <TimelineLine className='bg-[repeating-linear-gradient(0deg,var(--border),var(--border)_5px,var(--card)_6px,var(--card)_10px)]' />
                    <TimelineHeading className='text-sm font-normal'>Sender</TimelineHeading>
                    <TimelineContent className='flex flex-col gap-0.5 pb-2'>
                      <span className='text-base font-medium'>{item.sender}</span>
                      <span className='text-muted-foreground text-sm'>{item.senderContent}</span>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem status='done' className='mt-2 gap-x-4'>
                    <TimelineDot status='custom'>
                      <RiMapPinLine className='text-primary size-4' />
                    </TimelineDot>
                    <TimelineHeading className='text-sm font-normal'>Receiver</TimelineHeading>
                    <TimelineContent className='mt-0.5 flex flex-col gap-0.5 pb-0'>
                      <span className='text-base font-medium'>{item.receiver}</span>
                      <span className='text-muted-foreground text-sm'>{item.receiverContent}</span>
                    </TimelineContent>
                  </TimelineItem>
                </Timeline>
                {index !== tab.content.length - 1 && (
                  <div className='pl-4'>
                    <Separator />
                  </div>
                )}
              </div>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  )
}

export default OrdersCard
