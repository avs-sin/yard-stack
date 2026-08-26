import {
  RiBarChart2Line,
  RiBox1Line,
  RiGroupLine,
  RiReceiptLine,
  RiSettingsLine,
  RiShoppingCartLine,
  RiStoreLine,
  RiTruckLine
} from '@remixicon/react'

import { createCaseflowSeed } from '@/fake-db/caseflow/seed'
import { ghostSkus } from '@/lib/caseflow-ghost'
import { getNavigationForRole } from '@/lib/caseflow-nav'
import { MANUFACTURER_COMPANY_NAME } from '@/lib/caseflow-brand'
import type { SearchData } from '@/assets/data/search'
import type { CaseflowRole } from '@/types/caseflow'
import type { NavigationItem, NavigationSection } from '@/views/pages/dashboard/menu-sheet'

function iconForHref(href: string) {
  if (href.includes('catalog') || href.includes('product')) return RiBox1Line
  if (href.includes('cart')) return RiShoppingCartLine
  if (href.includes('checkout')) return RiReceiptLine
  if (href.includes('purchase-order') || href.includes('/orders')) return RiTruckLine
  if (href.includes('customer') || href.includes('vendor/account') || href.includes('vendor/list') || href.includes('vendor/details')) return RiStoreLine
  if (href.includes('settings') || href.includes('shipping') || href.includes('locations')) return RiSettingsLine
  if (href.includes('distributor') || href.includes('manufacturer') || href === '/vendor') return RiBarChart2Line

  return RiGroupLine
}

function flattenNav(sections: NavigationSection[]): SearchData[] {
  return sections.map(section => ({
    title: section.title,
    data: [
      ...(section.href
        ? [
            {
              icon: iconForHref(section.href),
              name: section.title,
              href: section.href,
              tags: [section.title.toLowerCase(), 'ghost energy']
            }
          ]
        : []),
      ...(section.items ?? [])
        .filter((item): item is Extract<NavigationItem, { href: string }> => item.type !== 'label')
        .map(item => ({
          icon: iconForHref(item.href),
          name: item.title,
          href: item.href,
          tags: [item.title.toLowerCase(), section.title.toLowerCase(), 'ghost energy']
        })),
      ...(section.groups ?? []).flatMap(group =>
        group.items.map(item => ({
          icon: iconForHref(item.href),
          name: item.title,
          href: item.href,
          tags: [item.title.toLowerCase(), group.groupTitle.toLowerCase(), 'ghost energy']
        }))
      )
    ]
  }))
}

function catalogHref(role: CaseflowRole | null) {
  if (role === 'vendor') return '/vendor/catalog'
  if (role === 'manufacturer') return '/manufacturer/products'
  if (role === 'store') return '/store/shop'

  return '/distributor/products'
}

export function getSearchDataForRole(role: CaseflowRole | null): SearchData[] {
  const portal = flattenNav(getNavigationForRole(role)).filter(group => group.data.length > 0)
  const skus = ghostSkus(createCaseflowSeed())

  return [
    ...portal,
    {
      title: MANUFACTURER_COMPANY_NAME,
      data: skus.map(sku => ({
        icon: RiBox1Line,
        name: sku.productName,
        href: catalogHref(role),
        tags: [sku.productName.toLowerCase(), sku.sku.toLowerCase(), 'ghost energy', sku.category.toLowerCase()]
      }))
    }
  ]
}

export function getSearchSuggestionsForRole(role: CaseflowRole | null) {
  if (role === 'vendor') {
    return [
      { title: 'Overview', href: '/vendor', icon: RiBarChart2Line },
      { title: 'Catalog', href: '/vendor/catalog', icon: RiBox1Line },
      { title: 'Orders', href: '/vendor/orders', icon: RiReceiptLine },
      { title: 'Account', href: '/vendor/account', icon: RiGroupLine }
    ]
  }

  if (role === 'manufacturer') {
    return [
      { title: 'Dashboard', href: '/manufacturer', icon: RiBarChart2Line },
      { title: 'Products', href: '/manufacturer/products', icon: RiBox1Line },
      { title: 'Purchase orders', href: '/manufacturer/purchase-orders', icon: RiReceiptLine }
    ]
  }

  if (role === 'distributor') {
    return [
      { title: 'Dashboard', href: '/distributor', icon: RiBarChart2Line },
      { title: 'Products', href: '/distributor/products', icon: RiBox1Line },
      { title: 'Orders', href: '/distributor/orders', icon: RiReceiptLine }
    ]
  }

  if (role === 'store') {
    return [
      { title: 'Store', href: '/store', icon: RiStoreLine },
      { title: 'Shop', href: '/store/shop', icon: RiBox1Line },
      { title: 'Orders', href: '/store/account/orders', icon: RiReceiptLine }
    ]
  }

  return [
    { title: 'Distributor', href: '/distributor', icon: RiBarChart2Line },
    { title: 'Vendor', href: '/vendor', icon: RiGroupLine },
    { title: 'Manufacturer', href: '/manufacturer', icon: RiStoreLine },
    { title: 'Store', href: '/store', icon: RiStoreLine }
  ]
}
