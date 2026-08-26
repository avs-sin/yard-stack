export const DISTRIBUTOR_MANUFACTURERS_HREF = '/distributor/manufacturers'
export const DISTRIBUTOR_MANUFACTURER_FIXTURE_ID = 1

export function manufacturerRecordHref(id: string | number) {
  return `${DISTRIBUTOR_MANUFACTURERS_HREF}/${id}`
}
