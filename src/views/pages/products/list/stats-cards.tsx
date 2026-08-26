// React Imports
import { Fragment } from 'react'

// Third-party Imports
import { RiBox1Line, RiStoreLine, RiTruckLine, RiWalletLine } from '@remixicon/react'

// Component Imports
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { getProductListStats } from '@/fake-db/caseflow/dashboard-fixtures'

const icons = [RiStoreLine, RiTruckLine, RiBox1Line, RiWalletLine]
const stats = getProductListStats().map((stat, index) => ({
  ...stat,
  icon: icons[index]
}))

const statGroups = [stats.slice(0, 2), stats.slice(2, 4)]

const ProductStatsCards = () => {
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
                        <p className='text-muted-foreground text-sm'>{stat.detail}</p>
                      </div>
                      <div className='bg-muted flex size-11 items-center justify-center rounded-lg'>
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

export default ProductStatsCards
