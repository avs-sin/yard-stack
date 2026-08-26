// Third-party Imports
import { RiCalendarLine, RiBankCardLine, RiMapPinLine, RiPhoneLine, RiReceiptLine, RiUserLine } from '@remixicon/react'

// Component Imports
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const AdditionalInfo = () => {
  return (
    <div className='mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
      <Card className='shadow-none'>
        <CardContent>
          <h5 className='text-foreground mb-4 text-lg font-medium'>Shipping Information</h5>
          <div className='space-y-3'>
            <div className='flex items-center gap-3'>
              <RiUserLine className='text-muted-foreground size-5' />
              <div>
                <div className='font-medium'>John Doe</div>
                <div className='text-muted-foreground text-sm'>Customer</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <RiPhoneLine className='text-muted-foreground size-5' />
              <div>
                <div className='font-medium'>+1 (555) 123-4567</div>
                <div className='text-muted-foreground text-sm'>Mobile</div>
              </div>
            </div>
            <div className='flex items-start gap-3'>
              <RiMapPinLine className='text-muted-foreground mt-0.5 size-5' />
              <div>
                <div className='font-medium'>3891 Ranchview Dr</div>
                <div className='text-muted-foreground text-sm'>Richardson, California 62639</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='shadow-none'>
        <CardContent>
          <h5 className='text-foreground mb-4 text-lg font-medium'>Payment Information</h5>
          <div className='space-y-3'>
            <div className='flex items-center gap-3'>
              <RiBankCardLine className='text-muted-foreground size-5' />
              <div>
                <div className='font-medium'>**** **** **** 1234</div>
                <div className='text-muted-foreground text-sm'>Visa ending in 1234</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <RiCalendarLine className='text-muted-foreground size-5' />
              <div>
                <div className='font-medium'>12/26</div>
                <div className='text-muted-foreground text-sm'>Expiry date</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <RiReceiptLine className='text-muted-foreground size-5' />
              <div>
                <div className='font-medium'>$79.99</div>
                <div className='text-muted-foreground text-sm'>Total amount</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='shadow-none'>
        <CardContent>
          <h5 className='text-foreground mb-4 text-lg font-medium'>Order Summary</h5>
          <div className='space-y-3 text-sm'>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Subtotal</span>
              <span className='font-medium'>$69.99</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Shipping</span>
              <span className='font-medium'>$9.99</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Tax</span>
              <span className='font-medium'>$7.00</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Discount</span>
              <span className='font-medium text-green-600'>-$6.99</span>
            </div>
            <Separator />
            <div className='flex justify-between text-base font-semibold'>
              <span>Total</span>
              <span>$79.99</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdditionalInfo
