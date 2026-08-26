// Next Imports
import type { Metadata } from 'next'

// Component Imports
import { TrackOrderView } from '@/shopix/views/account/track-order'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Track Order',
  description: 'Track the delivery status of your Shopix order.',
  url: '/account/track-order'
})

const TrackOrderPage = () => {
  return <TrackOrderView />
}

export default TrackOrderPage
