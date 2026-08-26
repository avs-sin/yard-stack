'use client'

// Next Imports
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Third-party Imports
import { RiMenuLine, RiHeartLine, RiShoppingCartLine } from '@remixicon/react'

// Component Imports
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu'
import { Separator } from '@/components/ui/separator'
import CommandMenu from '@/components/layout/command-menu'
import ThemeCustomizer from '@/components/layout/theme-customizer'
import ThemeDropdown from '@/components/layout/theme-dropdown'
import FavoritesDropdown from '@/views/pages/dashboard/dropdown-favorites'
import CaseflowCartDropdown from '@/views/pages/caseflow/caseflow-cart-dropdown'
import ProfileDropdown from '@/views/pages/dashboard/dropdown-profile'
import MenuSheet from '@/views/pages/dashboard/menu-sheet'
import PortalLogo from '@/components/layout/portal-logo'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { getPortalBrandName, getPortalInitials } from '@/lib/caseflow-brand'
import { getNavigationForRole } from '@/lib/caseflow-nav'
import { isBestHrefMatch } from '@/lib/vendor-portal'

// Hook Imports
import { useSettings } from '@/hooks/use-settings'

// Util Imports
import { cn } from '@/lib/utils'

// SVG Imports
import LightDarkMode from '@/assets/svg/light-dark-mode'

// Data Imports
import { favoritesData } from '@/assets/data/header'

// Type Imports
import type { NavigationSection } from '@/views/pages/dashboard/menu-sheet'

// Config Imports
import themeConfig from '@/configs/theme-config'

const Header = () => {
  // Hooks
  const pathname = usePathname()
  const { session } = useCaseflowSession()
  const navigationData = getNavigationForRole(session?.role ?? null)
  const brandName = getPortalBrandName(session?.role, themeConfig.templateName)

  const navHrefs = navigationData.flatMap(item => [
    ...(item.href ? [item.href] : []),
    ...((item.items ?? []).flatMap(child => (child.type === 'label' || !child.href ? [] : [child.href])))
  ])

  const isNavActive = (navItem: NavigationSection): boolean => {
    if (navItem.href) {
      return isBestHrefMatch(pathname, navItem.href, navHrefs)
    }

    if (navItem.groups) {
      return navItem.groups.some(group => group.items.some(item => pathname.startsWith(item.href)))
    }

    return navItem.items?.some(item => item.type !== 'label' && item.href && pathname.startsWith(item.href)) ?? false
  }

  const isItemActive = (href: string): boolean => pathname === href || pathname.startsWith(href)

  // Hooks
  const { settings } = useSettings()

  const navActiveClass =
    'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground data-open:bg-primary data-open:text-primary-foreground data-open:hover:bg-primary data-popup-open:bg-primary data-popup-open:text-primary-foreground data-popup-open:hover:bg-primary'

  return (
    <header className='bg-card sticky top-0 z-50 border-b'>
      <div
        className={cn(
          'mx-auto flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 sm:px-6',
          settings.layout === 'compact' ? 'max-w-384' : 'w-full'
        )}
      >
        <div className='flex shrink-0 items-center gap-3'>
          <MenuSheet
            logoName={brandName}
            role={session?.role}
            navigationData={navigationData}
            trigger={
              <Button variant='outline' size='icon-lg' className='inline-flex md:hidden'>
                <RiMenuLine />
                <span className='sr-only'>Menu</span>
              </Button>
            }
          />
          <Link href='/'>
            <div className='flex items-center'>
              <PortalLogo role={session?.role} className='size-8.5' />
              <span className='ml-2.5 hidden text-xl font-semibold lg:block'>{brandName}</span>
            </div>
          </Link>
        </div>
        <NavigationMenu
          key={pathname}
          align='start'
          className='order-last hidden max-w-none min-w-0 basis-full justify-start md:block xl:order-none xl:flex-1 xl:basis-0'
        >
          <NavigationMenuList className='w-full min-w-0 justify-start gap-0.5 overflow-x-auto'>
            {navigationData.map(navItem => {
              const active = isNavActive(navItem)

              if (navItem.href) {
                return (
                  <NavigationMenuItem key={navItem.title}>
                    <Link
                      href={navItem.href}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        'flex h-8 flex-row items-center gap-1 px-2!',
                        active && navActiveClass
                      )}
                    >
                      <span className='hidden lg:inline-flex'>{navItem.icon}</span>
                      {navItem.title}
                    </Link>
                  </NavigationMenuItem>
                )
              }

              if (navItem.groups) {
                return (
                  <NavigationMenuItem key={navItem.title}>
                    <NavigationMenuTrigger
                      className={cn('h-8 gap-1 px-2', active && navActiveClass)}
                    >
                      <span className='hidden lg:inline-flex'>{navItem.icon}</span>
                      {navItem.title}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className='data-[motion=from-start]:slide-in-from-left-30! data-[motion=to-start]:slide-out-to-left-30! data-[motion=from-end]:slide-in-from-right-30! data-[motion=to-end]:slide-out-to-right-30!'>
                      <div className='grid grid-cols-1 gap-x-1 gap-y-2 p-4 md:grid-cols-2'>
                        {navItem.groups.map(group => (
                          <div key={group.groupTitle} className='min-w-36'>
                            <p className='text-muted-foreground mb-1 px-2 pb-1 text-xs font-medium tracking-wider uppercase'>
                              {group.groupTitle}
                            </p>
                            <ul className='space-y-0.5'>
                              {group.items.map(item => (
                                <li key={item.title}>
                                  <Link
                                    href={item.href}
                                    className={cn(
                                      'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block rounded-sm px-2 py-1.5 text-sm transition-colors outline-none',
                                      isItemActive(item.href) && 'bg-accent text-accent-foreground font-medium'
                                    )}
                                  >
                                    {item.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                )
              }

              return (
                <NavigationMenuItem key={navItem.title}>
                  <NavigationMenuTrigger className={cn('h-8 gap-1 px-2', active && navActiveClass)}>
                    <span className='hidden lg:inline-flex'>{navItem.icon}</span>
                    {navItem.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className='data-[motion=from-start]:slide-in-from-left-30! data-[motion=to-start]:slide-out-to-left-30! data-[motion=from-end]:slide-in-from-right-30! data-[motion=to-end]:slide-out-to-right-30! min-w-44'>
                    <ul className='space-y-0.5'>
                      {navItem.items?.map((item, i) =>
                        item.type === 'label' ? (
                          <li key={`label-${i}`}>
                            <Separator className='my-1' />
                            <p className='text-muted-foreground px-3 pt-2 pb-1 text-xs font-medium tracking-wider uppercase'>
                              {item.title}
                            </p>
                          </li>
                        ) : (
                          <li key={item.title}>
                            <Link
                              href={item.href ?? '#'}
                              className={cn(
                                'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block rounded-sm px-3 py-1.5 text-sm transition-colors outline-none',
                                item.href && isItemActive(item.href) && 'bg-accent text-accent-foreground font-medium'
                              )}
                            >
                              {item.title}
                            </Link>
                          </li>
                        )
                      )}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              )
            })}
          </NavigationMenuList>
        </NavigationMenu>
        <div className='ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1'>
          <CommandMenu />
          <ThemeCustomizer />
          <ThemeDropdown
            trigger={
              <Button variant='ghost' size='icon-lg' className='max-sm:hidden'>
                <LightDarkMode />
              </Button>
            }
          />
          <FavoritesDropdown
            data={favoritesData}
            trigger={
              <Button variant='ghost' size='icon-lg'>
                <RiHeartLine />
              </Button>
            }
          />
          {session?.role === 'vendor' && (
            <CaseflowCartDropdown
              trigger={
                <Button variant='ghost' size='icon-lg'>
                  <RiShoppingCartLine />
                </Button>
              }
            />
          )}
          <ProfileDropdown
            trigger={
              <Button variant='ghost' size='icon-lg'>
                <Avatar className='size-[inherit] rounded-[inherit] after:rounded-[inherit]'>
                  <AvatarFallback className='rounded-[inherit]'>{getPortalInitials(session?.role)}</AvatarFallback>
                </Avatar>
              </Button>
            }
          />
        </div>
      </div>
    </header>
  )
}

export default Header
