// Component Imports
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const OrderHeader = () => {
  return (
    <div className='mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center'>
      <div className='space-y-1'>
        <div className='flex items-center gap-2'>
          <h5 className='text-foreground text-lg font-medium'>Order #32543</h5>
          <Badge className='border-none bg-green-600/10 text-green-600'>Paid</Badge>
          <Badge className='border-none bg-blue-600/10 text-blue-600'>Ready to Pickup</Badge>
        </div>
        <p className='text-muted-foreground text-sm'>Aug 17, 2025, 5:48 (ET)</p>
      </div>
      <Button
        variant='destructive'
        className='bg-destructive/10 text-destructive hover:bg-destructive/20 border-none shadow-none'
      >
        Delete Order
      </Button>
    </div>
  )
}

export default OrderHeader
