import { describe, expect, it } from 'vitest'

import {
  DISTRIBUTOR_VENDORS_HREF,
  getDistributorVendorAccountTab,
  vendorAccountHref
} from '@/lib/distributor-vendors'

describe('distributor vendor account routes', () => {
  it('builds list and per-vendor account hrefs', () => {
    expect(DISTRIBUTOR_VENDORS_HREF).toBe('/distributor/vendors')
    expect(vendorAccountHref(1001)).toBe('/distributor/vendors/1001')
    expect(vendorAccountHref(1001, 'security')).toBe('/distributor/vendors/1001/security')
    expect(vendorAccountHref(1001, 'billing')).toBe('/distributor/vendors/1001/billing')
    expect(vendorAccountHref(1001, 'notifications')).toBe('/distributor/vendors/1001/notifications')
  })

  it('maps account routes onto the in-page tabs', () => {
    expect(getDistributorVendorAccountTab('/distributor/vendors/1001')).toBe('overview')
    expect(getDistributorVendorAccountTab('/distributor/vendors/1001/security')).toBe('security')
    expect(getDistributorVendorAccountTab('/distributor/vendors/1001/billing')).toBe('billing')
    expect(getDistributorVendorAccountTab('/distributor/vendors/1001/notifications')).toBe('notifications')
  })
})
