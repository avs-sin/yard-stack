import { describe, expect, it } from 'vitest'

import { getOrderRecordHref } from '@/lib/order-href'

describe('getOrderRecordHref', () => {
  it('sends each role to its own order record', () => {
    expect(getOrderRecordHref('distributor', 5434)).toBe('/distributor/orders/5434')
    expect(getOrderRecordHref('vendor', 5434)).toBe('/vendor/orders/5434')
    expect(getOrderRecordHref('manufacturer', '5434-GHOST')).toBe('/manufacturer/purchase-orders/5434-GHOST')
  })
})
