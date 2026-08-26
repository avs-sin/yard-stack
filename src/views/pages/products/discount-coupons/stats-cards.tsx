// React Imports
import { Fragment } from 'react'

// Third-party Imports
import { RiVerifiedBadgeLine, RiCoinLine, RiTicket2Line, RiArrowRightUpLongLine } from '@remixicon/react'

// Component Imports
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const stats = [
  { label: 'Total Coupons', value: '24', icon: RiTicket2Line, color: 'bg-primary/10 text-primary' },
  { label: 'Active Coupons', value: '18', icon: RiVerifiedBadgeLine, color: 'bg-green-600/10 text-green-600' },
  { label: 'Total Savings', value: '$12,450', icon: RiCoinLine, color: 'bg-amber-600/10 text-amber-600' },
  { label: 'Usage Rate', value: '68%', icon: RiArrowRightUpLongLine, color: 'bg-blue-600/10 text-blue-600' }
]

const statGroups = [stats.slice(0, 2), stats.slice(2, 4)]

const CouponStatsCards = () => {
  return (
    <Card className='mb-6'>
      <CardContent>
        <div className='flex gap-5 max-xl:flex-col'>
          {statGroups.map((group, groupIndex) => (
            <Fragment key={groupIndex}>
              {groupIndex > 0 && (
                <>
                  <Separator className='xl:hidden' />
                  <Separator orientation='vertical' className='hidden xl:block' />
                </>
              )}
              <div className='flex flex-1 gap-5 max-sm:flex-col'>
                {group.map((stat, statIndex) => (
                  <Fragment key={stat.label}>
                    {statIndex > 0 && (
                      <>
                        <Separator className='sm:hidden' />
                        <Separator orientation='vertical' className='hidden sm:block' />
                      </>
                    )}
                    <div className='flex flex-1 items-start justify-between gap-4'>
                      <div className='space-y-1'>
                        <p className='text-muted-foreground text-sm'>{stat.label}</p>
                        <p className='text-foreground text-2xl font-medium'>{stat.value}</p>
                      </div>
                      <div className={`flex size-11 items-center justify-center rounded-lg ${stat.color}`}>
                        <stat.icon className='size-6' />
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default CouponStatsCards
