// Component Imports
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineHeading,
  TimelineItem,
  TimelineLine
} from '@/components/ui/timeline'

const activities = [
  {
    label: 'Order was placed (Order ID: #32543)',
    time: 'Tuesday 11:29 AM',
    desc: 'Your order has been placed successfully',
    completed: true
  },
  { label: 'Pick-up', time: 'Wednesday 11:29 AM', desc: 'Pick-up scheduled with courier', completed: true },
  { label: 'Dispatched', time: 'Thursday 11:29 AM', desc: 'Item has been picked up by courier', completed: true },
  {
    label: 'Package arrived',
    time: 'Saturday 15:20 AM',
    desc: 'Package arrived at an Amazon facility, NY',
    completed: true
  },
  {
    label: 'Dispatched for delivery',
    time: 'Today 14:12 PM',
    desc: 'Package has left an Amazon facility, NY',
    completed: false
  },
  { label: 'Delivery', time: null, desc: 'Package will be delivered by tomorrow', completed: false }
]

const ShippingActivity = () => {
  return (
    <Card className='shadow-none'>
      <CardHeader>
        <h5 className='text-foreground text-lg font-medium'>Shipping activity</h5>
      </CardHeader>
      <CardContent>
        <Timeline>
          {activities.map((activity, index) => {
            const isLast = index === activities.length - 1

            return (
              <TimelineItem key={index} status='done' className='gap-x-0'>
                <TimelineDot
                  status='custom'
                  className={`flex size-4.5 shrink-0 items-center justify-center rounded-full ${
                    activity.completed ? 'bg-primary/20' : 'bg-muted'
                  }`}
                >
                  <span className={`size-3 rounded-full ${activity.completed ? 'bg-primary' : 'bg-secondary'}`} />
                </TimelineDot>
                {!isLast && <TimelineLine done className='bg-muted min-h-8' />}
                <TimelineHeading className='text-foreground flex w-full items-center justify-between pt-2.5 pb-1 pl-4 text-sm font-medium text-wrap'>
                  <span className={activity.completed ? 'text-foreground' : 'text-muted-foreground'}>
                    {activity.label}
                  </span>
                  {activity.time ? (
                    <span className='text-muted-foreground pl-2 text-xs font-normal text-nowrap'>{activity.time}</span>
                  ) : null}
                </TimelineHeading>
                <TimelineContent className='flex flex-col gap-1 pb-3 pl-4'>
                  <span className='text-muted-foreground text-sm'>{activity.desc}</span>
                </TimelineContent>
              </TimelineItem>
            )
          })}
        </Timeline>
      </CardContent>
    </Card>
  )
}

export default ShippingActivity
