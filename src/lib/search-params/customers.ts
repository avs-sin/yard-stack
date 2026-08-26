import { parseAsInteger, parseAsString, throttle } from 'nuqs'

export const customersSearchParams = {
  search: parseAsString.withDefault('').withOptions({ limitUrlUpdates: throttle(300) }),
  page: parseAsInteger.withDefault(1).withOptions({ history: 'push' }),
  pageSize: parseAsInteger.withDefault(10)
}
