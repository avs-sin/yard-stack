import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

import Logo from '@/components/shadcn-studio/logo'
import { RiTruckLine, RiWalletLine, RiResetLeftLine, RiMapPinLine, RiPhoneLine, RiMailLine, RiShieldKeyholeLine } from "@remixicon/react"

const MegaFooter = () => {
  return (
    <footer>
      <div className='mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 md:grid-cols-3'>
        <Card className='bg-background rounded-none shadow-none ring-0 max-sm:border-b sm:border-r'>
          <CardContent>
            <div className='item-center flex justify-center'>
              <Avatar className='size-13 after:border-none'>
                <AvatarFallback className='bg-muted text-foreground'>
                  <RiTruckLine className='size-7' />
                </AvatarFallback>
              </Avatar>
            </div>
          </CardContent>
          <CardContent>
            <div className='flex flex-col items-center gap-4'>
              <h6 className='text-xl font-semibold'>Dock delivery</h6>
              <p className='text-center text-base'>
                Ghost Energy cases ship from Union City with no freight on standard Bay Area wholesale orders.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className='bg-background rounded-none shadow-none ring-0 max-sm:border-b sm:border-r'>
          <CardContent>
            <div className='item-center flex justify-center'>
              <Avatar className='size-13 after:border-none'>
                <AvatarFallback className='bg-muted text-foreground'>
                  <RiWalletLine className='size-7' />
                </AvatarFallback>
              </Avatar>
            </div>
          </CardContent>
          <CardContent>
            <div className='flex flex-col items-center gap-4'>
              <h6 className='text-xl font-semibold'>Wholesale checkout</h6>
              <p className='text-center text-base'>
                Place a case order online, then manage restocks and purchase orders in the vendor portal.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className='bg-background rounded-none shadow-none ring-0'>
          <CardContent>
            <div className='item-center flex justify-center'>
              <Avatar className='size-13 after:border-none'>
                <AvatarFallback className='bg-muted text-foreground'>
                  <RiResetLeftLine className='size-7' />
                </AvatarFallback>
              </Avatar>
            </div>
          </CardContent>
          <CardContent>
            <div className='flex flex-col items-center gap-4'>
              <h6 className='text-xl font-semibold'>Damaged cases</h6>
              <p className='text-center text-base'>
                Report damaged or shorted cases within 7 days and we will credit or replace the affected pack.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      <Separator />
      <div className='mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:grid-cols-2 sm:px-6 sm:py-16 md:py-24 lg:grid-cols-4 lg:px-8'>
        <div className='flex flex-col gap-8'>
          <a href='/store'>
            <Logo className='gap-3' />
          </a>
          <div className='space-y-3'>
            <div className='flex items-start gap-2'>
              <RiMapPinLine className='size-5 shrink-0' />
              <span>800 Warehouse Way, Union City, CA 94587</span>
            </div>
            <div className='flex items-center gap-2'>
              <RiPhoneLine className='size-5 shrink-0' />
              <span>Phone not provided</span>
            </div>
            <div className='flex items-center gap-2'>
              <RiMailLine className='size-5 shrink-0' />
              <span>orders@nextwave.local</span>
            </div>
          </div>
        </div>
        <div className='flex flex-col gap-5'>
          <div className='text-xl font-semibold'>My Account</div>
          <ul className='text-muted-foreground **:[a:hover]:text-primary space-y-3'>
            <li>
              <a href='/pages/auth/login-v1'>Vendor portal</a>
            </li>
            <li>
              <a href='/store/cart'>Shopping Cart</a>
            </li>
            <li>
              <a href='/store/checkout'>Checkout</a>
            </li>
            <li>
              <a href='/vendor/orders'>Order History</a>
            </li>
          </ul>
        </div>
        <div className='flex flex-col gap-5'>
          <div className='text-xl font-semibold'>Shop Departments</div>
          <ul className='text-muted-foreground **:[a:hover]:text-primary space-y-3'>
            <li>
              <a href='/store/catalog'>Ghost Energy catalog</a>
            </li>
            <li>
              <a href='/store/products'>All products</a>
            </li>
            <li>
              <a href='/store/about'>About Next Wave</a>
            </li>
            <li>
              <a href='/store/faq'>Wholesale FAQ</a>
            </li>
          </ul>
        </div>
        <div className='flex flex-col gap-4'>
          <div className='text-xl font-semibold'>Trade desk</div>
          <div className='flex flex-col items-center gap-6'>
            <Button
              render={<a href='/store/contact' />}
              nativeButton={false}
              className='bg-card-foreground hover:bg-card-foreground! h-16 w-full max-w-87 gap-4 rounded-sm px-6 py-3'
            >
              <img
                src='https://cdn.shadcnstudio.com/ss-assets/brand-logo/apple-icon.png'
                className='size-8.5 invert dark:invert-0'
                alt='Open a trade account'
              />
              <div>
                <div className='text-card text-xs font-normal'>Open a</div>
                <div className='text-card text-base font-medium'>Trade account</div>
              </div>
            </Button>
            <Button
              render={<a href='/pages/auth/login-v1' />}
              nativeButton={false}
              className='bg-card-foreground hover:bg-card-foreground! h-16 w-full max-w-87 gap-4 rounded-sm px-6 py-3'
            >
              <img
                src='https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-play-icon.png'
                className='size-7.5'
                alt='Vendor portal'
              />
              <div>
                <div className='text-card text-xs font-normal'>Sign in to the</div>
                <div className='text-card text-base font-medium'>Vendor portal</div>
              </div>
            </Button>
          </div>
        </div>
      </div>
      <Separator />
      <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4 py-6 sm:px-6 lg:px-8'>
        <Badge variant='outline' className='h-auto py-1 text-base font-normal [&>svg]:size-5!'>
          <RiShieldKeyholeLine className='shrink-0 fill-green-600 text-white' />{' '}
          Net terms on approved accounts
        </Badge>
      </div>
      <Separator />
      <div className='mx-auto flex max-w-7xl justify-center px-4 py-6 sm:px-6 lg:px-8'>
        <p className='text-center font-medium text-balance'>
          {`©${new Date().getFullYear()}`} <a href='/store'>Next Wave Beverage</a>, wholesale Ghost Energy for Bay Area
          restaurants.
        </p>
      </div>
    </footer>
  )
}

export default MegaFooter
