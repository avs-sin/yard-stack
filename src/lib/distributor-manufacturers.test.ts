import { describe, expect, it } from 'vitest'

import { DISTRIBUTOR_MANUFACTURERS_HREF, manufacturerRecordHref } from '@/lib/distributor-manufacturers'

describe('distributor manufacturers', () => {
  it('nests the list and record under /distributor/manufacturers', () => {
    expect(DISTRIBUTOR_MANUFACTURERS_HREF).toBe('/distributor/manufacturers')
    expect(manufacturerRecordHref(1)).toBe('/distributor/manufacturers/1')
  })
})
