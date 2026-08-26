'use client'

// React Imports
import { useState } from 'react'
import type { ReactNode, ReactElement } from 'react'

// Next Imports
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Third-party Imports
import { useMedia } from 'react-use'
import { RiArrowRightSLine, RiCircleFill } from '@remixicon/react'

// Component Imports
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet'
import PortalLogo from '@/components/layout/portal-logo'

// Util Imports
import { isNavHrefActive } from '@/lib/vendor-portal'
import { cn } from '@/lib/utils'

// Type Imports
import type { CaseflowRole } from '@/types/caseflow'

export type NavigationItem =
  | { type: 'label'; title: string }
  | { type?: never; title: string; href: string; icon?: ReactNode }

export type NavigationGroupColumn = {
  groupTitle: string
  items: Array<{ title: string; href: string }>
}

export type NavigationSection = {
  title: string
  icon?: ReactNode
} & (
  | { href: string; items?: never; groups?: never }
  | { items: NavigationItem[]; href?: never; groups?: never }
  | { groups: NavigationGroupColumn[]; href?: never; items?: never }
)

// Props
type Props = {
  trigger: ReactElement
  logoName: string
  role?: CaseflowRole | null
  navigationData: NavigationSection[]
}

const MenuSheet = ({ trigger, logoName, role, navigationData }: Props) => {
  // States
  const [open, setOpen] = useState(false)

  // Hooks
  const isMobile = useMedia('(max-width: 1536px)', false)
  const pathname = usePathname()

  // Vars
  const navHrefs = navigationData.flatMap(item => [
    ...(item.href ? [item.href] : []),
    ...((item.items ?? []).flatMap(child => (child.type === 'label' || !child.href ? [] : [child.href])))
  ])

  const isItemActive = (href: string) => pathname === href || pathname.startsWith(href)

  const isSectionActive = (navItem: NavigationSection) => {
    if (navItem.href) return isNavHrefActive(pathname, navItem.href, navHrefs)

    if (navItem.groups) {
      return navItem.groups.some(group => group.items.some(item => pathname.startsWith(item.href)))
    }

    return navItem.items?.some(item => item.type !== 'label' && item.href && pathname.startsWith(item.href)) ?? false
  }

  const isOpen = isMobile && open

  const handleLinkClick = () => {
    setOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetTrigger render={trigger} />
      <SheetContent side='left' className='w-75 gap-0 p-0'>
        <SheetHeader className='p-4'>
          <SheetTitle hidden />
          <SheetDescription hidden />
          <Link href='#' onClick={handleLinkClick} className='self-start'>
            <div className='flex items-center'>
              <PortalLogo role={role} className='size-8.5' />
              <span className='ml-2.5 text-xl font-semibold'>{logoName}</span>
            </div>
          </Link>
        </SheetHeader>
        <div className='overflow-y-auto py-2'>
          {navigationData.map(navItem => {
            const sectionActive = isSectionActive(navItem)

            if (navItem.href) {
              return (
                <Link
                  key={navItem.title}
                  href={navItem.href}
                  className={cn(
                    'hover:bg-accent flex items-center gap-2 px-4 py-2 text-sm',
                    sectionActive && 'bg-primary text-primary-foreground font-medium'
                  )}
                  onClick={handleLinkClick}
                >
                  {navItem.icon && navItem.icon}
                  {navItem.title}
                </Link>
              )
            }

            if (navItem.groups) {
              return (
                <Collapsible key={navItem.title} className='w-full'>
                  <CollapsibleTrigger
                    className={cn(
                      'hover:bg-accent group flex w-full items-center justify-between px-4 py-2 text-sm',
                      sectionActive && 'bg-primary text-primary-foreground font-medium'
                    )}
                  >
                    <div className='flex items-center gap-2'>
                      {navItem.icon}
                      {navItem.title}
                    </div>
                    <RiArrowRightSLine className='size-4 shrink-0 transition-transform duration-300 group-data-panel-open:rotate-90' />
                  </CollapsibleTrigger>
                  <CollapsibleContent className='h-(--collapsible-panel-height) overflow-hidden transition-all duration-300 data-ending-style:h-0 data-starting-style:h-0'>
                    {navItem.groups.map(group => (
                      <div key={group.groupTitle}>
                        <p className='text-muted-foreground px-4 pt-2 pb-1 text-xs font-medium tracking-wider uppercase'>
                          {group.groupTitle}
                        </p>
                        {group.items.map(item => (
                          <Link
                            key={item.title}
                            href={item.href}
                            className={cn(
                              'hover:bg-accent flex items-center gap-2 px-4 py-2 text-sm',
                              isItemActive(item.href) && 'bg-accent text-accent-foreground font-medium'
                            )}
                            onClick={handleLinkClick}
                          >
                            <RiCircleFill className='ml-2 size-2' />
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              )
            }

            return (
              <Collapsible key={navItem.title} className='w-full'>
                <CollapsibleTrigger
                  className={cn(
                    'hover:bg-accent group flex w-full items-center justify-between px-4 py-2 text-sm',
                    sectionActive && 'bg-primary text-primary-foreground font-medium'
                  )}
                >
                  <div className='flex items-center gap-2'>
                    {navItem.icon}
                    {navItem.title}
                  </div>
                  <RiArrowRightSLine className='size-4 shrink-0 transition-transform duration-300 group-data-panel-open:rotate-90' />
                </CollapsibleTrigger>
                <CollapsibleContent className='h-(--collapsible-panel-height) overflow-hidden transition-all duration-300 data-ending-style:h-0 data-starting-style:h-0'>
                  {navItem.items?.map(item =>
                    item.type === 'label' ? (
                      <p
                        key={item.title}
                        className='text-muted-foreground px-4 pt-2 pb-1 text-xs font-medium tracking-wider uppercase'
                      >
                        {item.title}
                      </p>
                    ) : (
                      <Link
                        key={item.title}
                        href={item.href}
                        className={cn(
                          'hover:bg-accent flex items-center gap-2 px-4 py-2 text-sm',
                          isItemActive(item.href) && 'bg-accent text-accent-foreground font-medium'
                        )}
                        onClick={handleLinkClick}
                      >
                        <RiCircleFill className='ml-2 size-2' />
                        {item.title}
                      </Link>
                    )
                  )}
                </CollapsibleContent>
              </Collapsible>
            )
          })}
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MenuSheet
