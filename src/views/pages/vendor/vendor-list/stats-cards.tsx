// React Imports
import { Fragment } from 'react'

// Third-party Imports
import { RiBuildingLine, RiEmotionHappyLine, RiTruckLine, RiWalletLine } from '@remixicon/react'

// Component Imports
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const stats = [
  { label: 'Total Vendors', value: '250', icon: RiBuildingLine },
  { label: 'Average Revenue', value: '$75', icon: RiWalletLine },
  { label: 'On Delivery', value: '45', icon: RiTruckLine },
  { label: 'Vendor Satisfaction', value: '89%', icon: RiEmotionHappyLine }
]

const statGroups = [stats.slice(0, 2), stats.slice(2, 4)]

const VendorStatsCards = () => {
  return (
    <Card className='mb-6 shadow-none'>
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
                      <div>
                        <h4 className='text-foreground text-2xl font-medium'>{stat.value}</h4>
                        <p className='text-muted-foreground text-sm'>{stat.label}</p>
                      </div>
                      <div className='bg-muted flex size-10 items-center justify-center rounded-lg'>
                        <stat.icon className='text-foreground size-6' />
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

export default VendorStatsCards
