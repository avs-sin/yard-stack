// React Imports
import { Fragment } from 'react'

// Third-party Imports
import { RiGiftLine, RiMacbookLine, RiStoreLine, RiWalletLine } from '@remixicon/react'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const stats = [
  {
    label: 'In-store Sales',
    value: '$5,345.43',
    orders: '5k orders',
    change: '+5.7%',
    positive: true,
    icon: RiStoreLine
  },
  {
    label: 'Website Sales',
    value: '$674,347.12',
    orders: '21k orders',
    change: '+12.4%',
    positive: true,
    icon: RiMacbookLine
  },
  {
    label: 'Discount',
    value: '$14,235.12',
    orders: '6k orders',
    change: null,
    positive: true,
    icon: RiGiftLine
  },
  {
    label: 'Affiliate',
    value: '$8,345.23',
    orders: '150 orders',
    change: '-3.5%',
    positive: false,
    icon: RiWalletLine
  }
]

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
                        <div className='flex items-center gap-2 text-sm'>
                          <span className='text-muted-foreground'>{stat.orders}</span>
                          {stat.change && (
                            <Badge
                              className={
                                stat.positive
                                  ? 'border-none bg-green-600/10 text-green-600'
                                  : 'bg-destructive/10 text-destructive border-none'
                              }
                            >
                              {stat.change}
                            </Badge>
                          )}
                        </div>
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
