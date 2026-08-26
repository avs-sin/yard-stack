// Third-party Imports
import { RiVipCrownLine, RiMoneyDollarCircleLine, RiGiftLine, RiStarLine } from '@remixicon/react'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const CustomerInfoCards = () => {
  return (
    <div className='grid gap-6 md:grid-cols-2'>
      <Card className='shadow-none'>
        <CardContent className='space-y-2'>
          <div className='bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg'>
            <RiMoneyDollarCircleLine className='size-5' />
          </div>
          <h5 className='text-foreground text-lg font-medium'>Account Balance</h5>
          <div>
            <div className='flex items-center gap-1'>
              <span className='text-primary text-lg font-medium'>$0</span>
              <span className='text-muted-foreground text-sm'>Open balance</span>
            </div>
            <p className='text-muted-foreground text-sm'>Account balance for next purchase</p>
          </div>
        </CardContent>
      </Card>

      <Card className='shadow-none'>
        <CardContent className='space-y-2'>
          <div className='bg-success/10 text-success flex size-10 items-center justify-center rounded-lg'>
            <RiGiftLine className='size-5' />
          </div>
          <h5 className='text-foreground text-lg font-medium'>Loyalty Program</h5>
          <div>
            <Badge className='border-none bg-green-600/10 text-green-600'>Restaurant account</Badge>
            <p className='text-muted-foreground mt-1 text-sm'>Paid restocks from Next Wave Beverage</p>
          </div>
        </CardContent>
      </Card>

      <Card className='shadow-none'>
        <CardContent className='space-y-2'>
          <div className='bg-warning/10 text-warning flex size-10 items-center justify-center rounded-lg'>
            <RiStarLine className='size-5' />
          </div>
          <h5 className='text-foreground text-lg font-medium'>Wishlist</h5>
          <div>
            <div className='flex items-center gap-1'>
              <span className='text-warning text-lg font-medium'>0</span>
              <span className='text-muted-foreground text-sm'>Items in Wishlist</span>
            </div>
            <p className='text-muted-foreground text-sm'>Receive notification when items go on sale</p>
          </div>
        </CardContent>
      </Card>

      <Card className='shadow-none'>
        <CardContent className='space-y-2'>
          <div className='bg-info/10 text-info flex size-10 items-center justify-center rounded-lg'>
            <RiVipCrownLine className='size-5' />
          </div>
          <h5 className='text-foreground text-lg font-medium'>Coupons</h5>
          <div>
            <div className='flex items-center gap-1'>
              <span className='text-info text-lg font-medium'>0</span>
              <span className='text-muted-foreground text-sm'>Coupons</span>
            </div>
            <p className='text-muted-foreground text-sm'>Use coupon on next purchase</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CustomerInfoCards
