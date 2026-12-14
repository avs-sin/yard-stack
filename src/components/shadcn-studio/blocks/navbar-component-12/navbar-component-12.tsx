import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import Logo from '@/components/shadcn-studio/logo'
import CartDropdown from '@/components/shadcn-studio/blocks/dropdown-cart'
import { RiShoppingCartLine, RiMenuLine } from "@remixicon/react"

type NavigationItem = {
  title: string
  href: string
}[]

type CartData = {
  skuId?: string
  companySrc: string
  companyName: string
  freeShipping: boolean
  discount: number
  productSrc: string
  productName: string
  oldPrice: number
  price: number
  color: string
  size: string
  rating: number
  quantity: number
}[]

const Navbar = ({
  navigationData,
  cartData,
  logoHref = '/store',
  signInHref = '/pages/auth/login-v1',
  signUpHref = '/pages/auth/register-v1',
  cartViewAllHref = '/store/cart',
  cartCheckoutHref = '/store/checkout',
  onCartQuantityChange,
  onCartRemove
}: {
  navigationData: NavigationItem
  cartData: CartData
  logoHref?: string
  signInHref?: string
  signUpHref?: string
  cartViewAllHref?: string
  cartCheckoutHref?: string
  onCartQuantityChange?: (skuId: string, quantity: number) => void
  onCartRemove?: (skuId: string) => void
}) => {
  return (
    <header className='bg-background sticky top-0 z-50'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6'>
        <div className='text-muted-foreground flex items-center gap-6 font-medium max-lg:hidden'>
          {navigationData.map((item, index) => (
            <a key={index} href={item.href} className='hover:text-primary'>
              {item.title}
            </a>
          ))}
        </div>

        <a href={logoHref}>
          <Logo className='gap-3' />
        </a>

        <div className='flex items-center gap-4'>
          <a href={signInHref} className='font-medium max-sm:hidden'>
            Sign in
          </a>

          <a href={signUpHref} className='font-medium max-sm:hidden'>
            Sign up
          </a>

          <CartDropdown
            data={cartData}
            viewAllHref={cartViewAllHref}
            checkoutHref={cartCheckoutHref}
            onQuantityChange={onCartQuantityChange}
            onRemove={onCartRemove}
            trigger={
              <Button size='icon'>
                <RiShoppingCartLine
                />
              </Button>
            }
          />

          <DropdownMenu>
            <DropdownMenuTrigger className='lg:hidden' render={<Button variant='outline' size='icon' />}>
              <RiMenuLine
              />
              <span className='sr-only'>Menu</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-56' align='end'>
              <DropdownMenuGroup>
                {navigationData.map((item, index) => (
                  <DropdownMenuItem key={index}>
                    <a href={item.href}>{item.title}</a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator className='sm:hidden' />
                <DropdownMenuItem className='not-data-[variant=destructive]:focus:**:text-primary-foreground bg-transparent! sm:hidden'>
                  <Button className='grow' render={<a href={signInHref} />} nativeButton={false}>
                    Sign in
                  </Button>
                  <Button className='grow' render={<a href={signUpHref} />} nativeButton={false}>
                    Sign up
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

export default Navbar
