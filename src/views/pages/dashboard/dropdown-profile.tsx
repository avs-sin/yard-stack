// React Imports
import type { ReactElement } from 'react'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import {
  RiUserLine,
  RiSettingsLine,
  RiGroupLine,
  RiStoreLine,
  RiShoppingBagLine,
  RiLogoutBoxLine
} from '@remixicon/react'

// Component Imports
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { getPortalBrandName, getPortalHandle, getPortalInitials } from '@/lib/caseflow-brand'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

// Props
type Props = {
  trigger: ReactElement
  defaultOpen?: boolean
  align?: 'start' | 'center' | 'end'
}

const ProfileDropdown = ({ trigger, defaultOpen, align = 'end' }: Props) => {
  const { session } = useCaseflowSession()
  const displayName = getPortalBrandName(session?.role, 'Next Wave Beverage')
  const displayHandle = getPortalHandle(session?.role)
  const initials = getPortalInitials(session?.role)

  const ordersHref =
    session?.role === 'vendor'
      ? '/vendor/orders'
      : session?.role === 'manufacturer'
        ? '/manufacturer/purchase-orders'
        : session?.role === 'store'
          ? '/store/account/orders'
          : '/distributor/orders'

  const accountHref =
    session?.role === 'vendor' ? '/vendor/account' : session?.role === 'store' ? '/store/account' : '/user/profile'

  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent className='w-64' align={align || 'end'}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='flex items-center gap-3 px-4 py-3 font-normal'>
            <div className='relative'>
              <Avatar size='lg'>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className='ring-card absolute right-0 bottom-0 block size-2 rounded-full bg-green-600 ring-2' />
            </div>
            <div className='flex flex-1 flex-col items-start'>
              <span className='text-foreground text-base font-semibold'>{displayName}</span>
              <span className='text-muted-foreground text-sm'>{displayHandle}</span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            className='gap-2.5 px-4 py-2.5 text-sm'
            render={<Link href={accountHref} />}
          >
            <RiUserLine className='text-foreground size-4' />
            <span>My account</span>
          </DropdownMenuItem>
          <DropdownMenuItem className='gap-2.5 px-4 py-2.5 text-sm' render={<Link href='/settings/store' />}>
            <RiSettingsLine className='text-foreground size-4' />
            <span>Setting</span>
          </DropdownMenuItem>
          <DropdownMenuItem className='gap-2.5 px-4 py-2.5 text-sm' render={<Link href='/user/teams' />}>
            <RiGroupLine className='text-foreground size-4' />
            <span>Manage team</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          {session?.role === 'store' && (
            <DropdownMenuItem className='gap-2.5 px-4 py-2.5 text-sm' render={<Link href='/store/shop' />}>
              <RiStoreLine className='text-foreground size-4' />
              <span>Shop</span>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem className='gap-2.5 px-4 py-2.5 text-sm' render={<Link href={ordersHref} />}>
            <RiShoppingBagLine className='text-foreground size-4' />
            <span>Orders</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem variant='destructive' className='gap-2.5 px-4 py-2.5 text-sm'>
            <RiLogoutBoxLine className='size-4' />
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileDropdown
