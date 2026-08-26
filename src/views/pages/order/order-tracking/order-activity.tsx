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
  { label: 'Your order has been Placed.', time: '22 July, 2021 at 2:61 PM', primary: true },
  { label: 'Your order is successfully verified.', time: '23 July, 2021 at 7:32 PM', primary: true },
  { label: 'Your order is packed and ready for dispatch.', time: '24 July, 2021 at 5:32 AM', primary: true },
  {
    label: 'Courier partner Alex Brown is en route with your package.',
    time: '25 July, 2021 at 2:00 PM',
    primary: false
  },
  { label: 'Expected delivery to your address.', time: '28 July, 2021 at 2:00 PM', primary: false }
]

const OrderActivity = () => {
  return (
    <Card className='shadow-none'>
      <CardHeader>
        <h5 className='text-foreground text-lg font-medium'>Order activity</h5>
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
                    activity.primary ? 'bg-primary/20' : 'bg-muted'
                  }`}
                >
                  <span className={`size-3 rounded-full ${activity.primary ? 'bg-primary' : 'bg-secondary'}`} />
                </TimelineDot>
                {!isLast && <TimelineLine done className='bg-muted min-h-8' />}
                <TimelineHeading className='text-foreground flex w-full justify-between pt-2.5 pb-1 pl-4 text-sm font-medium text-wrap max-sm:flex-col sm:items-center'>
                  <span className={activity.primary ? 'text-foreground' : 'text-muted-foreground'}>
                    {activity.label}
                  </span>
                  <span className='text-muted-foreground text-xs font-normal text-nowrap sm:pl-2'>{activity.time}</span>
                </TimelineHeading>
                {!isLast && <TimelineContent className='pb-2 pl-4' />}
              </TimelineItem>
            )
          })}
        </Timeline>
      </CardContent>
    </Card>
  )
}

export default OrderActivity
