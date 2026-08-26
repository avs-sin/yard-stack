// Third-party Imports
import { RiBox3Line, RiCheckboxCircleLine, RiFileListLine, RiTruckLine } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { Timeline, TimelineDot, TimelineHeading, TimelineItem, TimelineLine } from '@/components/ui/timeline'
import {
  TimelineDotHorizontal,
  TimelineHeadingHorizontal,
  TimelineLineHorizontal
} from '@/components/ui/timeline-horizontal'

type StepIconType = typeof RiFileListLine

interface Step {
  label: string
  Icon: StepIconType
  active: boolean
}

const steps: Step[] = [
  { label: 'Order Placed', Icon: RiFileListLine, active: true },
  { label: 'Packaging', Icon: RiBox3Line, active: true },
  { label: 'On The Way', Icon: RiTruckLine, active: false },
  { label: 'Delivered', Icon: RiCheckboxCircleLine, active: false }
]

const OrderInfo = () => {
  return (
    <Card className='shadow-none'>
      <CardContent className='space-y-6 p-6'>
        <div className='bg-muted/50 flex flex-wrap items-center justify-between gap-6 rounded-lg p-6'>
          <div className='flex items-center gap-3'>
            <Avatar className='size-14'>
              <AvatarImage src='/images/avatars/1.webp' alt='Shamus Tuttle' />
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
            <div>
              <h6 className='text-foreground font-medium'>Shamus Tuttle</h6>
              <p className='text-muted-foreground text-sm'>Customer ID: #58909</p>
            </div>
          </div>
          <div className='space-y-1'>
            <p className='text-foreground text-xl'>#XYZ-42324568</p>
            <p className='text-muted-foreground text-sm'>Last Update: 27 July, 2021</p>
          </div>
        </div>

        {/* Vertical timeline — below sm */}
        <div className='block sm:hidden'>
          <Timeline>
            {steps.map((step, i) => {
              const isLast = i === steps.length - 1
              const { Icon } = step

              return (
                <TimelineItem key={step.label} status={step.active ? 'done' : 'default'}>
                  <TimelineDot
                    status='custom'
                    className={`size-10 ${step.active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                  >
                    <Icon className='size-5' />
                  </TimelineDot>
                  {!isLast && <TimelineLine done={steps[i + 1]?.active} />}
                  <TimelineHeading variant={step.active ? 'primary' : 'secondary'}>{step.label}</TimelineHeading>
                </TimelineItem>
              )
            })}
          </Timeline>
        </div>

        {/* Horizontal timeline — sm and above */}
        <div className='hidden overflow-x-auto px-2 sm:block'>
          <ul className='flex w-full min-w-[420px] items-start'>
            {steps.map((step, i) => {
              const isLast = i === steps.length - 1
              const { Icon } = step

              return (
                <li key={step.label} className={`flex flex-col items-start ${!isLast ? 'flex-1' : ''}`}>
                  <div className='flex w-full items-center'>
                    <TimelineDotHorizontal
                      status='custom'
                      className={`z-10 size-10 ${
                        step.active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <Icon className='size-5' />
                    </TimelineDotHorizontal>
                    {!isLast && (
                      <TimelineLineHorizontal
                        done={steps[i + 1]?.active}
                        className='h-0.5 min-h-0 w-full min-w-0 flex-1'
                      />
                    )}
                  </div>
                  <TimelineHeadingHorizontal
                    variant={step.active ? 'primary' : 'secondary'}
                    className='mt-2 whitespace-nowrap'
                  >
                    {step.label}
                  </TimelineHeadingHorizontal>
                </li>
              )
            })}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

export default OrderInfo
