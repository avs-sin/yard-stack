// Next Imports
import type { Metadata } from 'next'

// Component Imports
import { AddressesView } from '@/shopix/views/account/addresses'

// Utils Imports
import { generateMetadata as generateSEOMetadata } from '@/shopix/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'My Addresses',
  description: 'Manage your saved delivery and billing addresses on Shopix.',
  url: '/account/addresses'
})

const AddressesPage = () => {
  return <AddressesView />
}

export default AddressesPage
