'use client'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import { MapPinIcon, PhoneIcon, MailIcon, ShieldCheckIcon, ArrowRightIcon } from 'lucide-react'

// Component Imports
import { Button } from '@/shopix/components/ui/button'
import { Input } from '@/shopix/components/ui/input'
import { Separator } from '@/shopix/components/ui/separator'
import ContentLayout from '@/shopix/components/layout/content-layout'

// SVGs Imports
import EcommerceLogo from '@/assets/svg/next-wave-bev-logo'
import YoutubeIcon from '@/shopix/assets/svg/youtube-icon'
import FacebookIcon from '@/shopix/assets/svg/facebook-icon'
import InstagramIcon from '@/shopix/assets/svg/instagram-icon'

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { title: 'Shop the catalog', href: '/store/shop' },
      { title: 'Cocktail Mixers', href: '/store/shop?category=Cocktail+Mixers' },
      { title: 'Cocktail Syrups', href: '/store/shop?category=Cocktail+Syrups' },
      { title: 'Non-Alcoholic Spirits', href: '/store/shop?category=Non-Alcoholic+Spirits' }
    ]
  },
  {
    title: 'Trade desk',
    links: [
      { title: 'Vendor portal', href: '/vendor' },
      { title: 'Distributor portal', href: '/distributor' },
      { title: 'FAQ', href: '/store/faq' },
      { title: 'Privacy Policy', href: '/store/privacy-policy' },
      { title: 'Help', href: '/store/help' }
    ]
  }
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-background border-t'>
      {/* Main footer content */}
      <ContentLayout className='py-6 md:py-8 lg:py-14'>
        <div className='grid max-xl:gap-8 md:grid-cols-2 lg:grid-cols-4'>
          {/* Company info */}
          <div className='space-y-8'>
            <Link href='/store' className='flex items-center gap-1.5 text-xl font-semibold'>
              <EcommerceLogo className='text-primary size-8' />
              <span>Next Wave</span>
            </Link>
            <ul className='space-y-3'>
              <li className='flex gap-2'>
                <MapPinIcon className='size-5 shrink-0' />
                <span>
                  800 Warehouse Way <br /> Union City, CA 94587
                </span>
              </li>
              <li className='flex gap-2'>
                <PhoneIcon className='size-5 shrink-0' />
                <span>Phone not provided</span>
              </li>
              <li className='flex gap-2'>
                <MailIcon className='size-5 shrink-0' />
                <Link href='mailto:orders@nextwave.local' className='hover:text-primary transition-colors'>
                  orders@nextwave.local
                </Link>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className='col-span-2 grid grid-cols-1 gap-8 sm:grid-cols-2 md:max-lg:order-1'>
            {footerLinks.map(column => (
              <div key={column.title}>
                <h4 className='mb-4 text-xl font-semibold'>{column.title}</h4>
                <ul className='space-y-3'>
                  {column.links.map(link => (
                    <li key={link.title}>
                      <Link href={link.href} className='text-muted-foreground hover:text-primary transition-colors'>
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter subscription */}
          <div className='flex flex-col gap-6'>
            <div className='space-y-2.5'>
              <h4 className='text-lg font-semibold'>Get the Latest Offers & Discounts</h4>
              <form className='flex gap-2' onSubmit={e => e.preventDefault()}>
                <Input type='email' placeholder='Your email address' className='input-lg' />
                <Button
                  type='submit'
                  size='icon-lg'
                  className='bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
                >
                  <ArrowRightIcon />
                </Button>
              </form>
            </div>
            <p className='text-muted-foreground text-sm'>
              Wholesale case quotes only. No card charge on this storefront.
            </p>
          </div>
        </div>
      </ContentLayout>

      {/* divider */}
      <Separator />

      <div className='py-6 max-sm:px-4'>
        <div className='flex flex-wrap items-center justify-center gap-4'>
          <span className='border-border inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-base'>
            <ShieldCheckIcon className='size-5 shrink-0 text-green-600 dark:text-green-400' />
            Net terms on approved accounts
          </span>
        </div>
      </div>

      {/* divider */}
      <Separator />

      {/* Bottom bar */}
      <ContentLayout className='py-6'>
        <div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
          <p className='text-center text-base font-medium md:text-left'>
            &copy; {currentYear}{' '}
            <Link href='/store' className='text-primary font-bold hover:underline'>
              Next Wave Beverage
            </Link>
            . Ghost Energy, LAVA, and Seven Giants cases for Tuscan Cove and retail partners.
          </p>

          <div className='flex items-center gap-6'>
            <a href='#'>
              <YoutubeIcon className='text-primary/70 hover:text-primary size-5.5' />
            </a>
            <a href='#'>
              <FacebookIcon className='text-primary/70 hover:text-primary size-5.5' />
            </a>
            <a href='#'>
              <InstagramIcon className='text-primary/70 hover:text-primary size-5.5' />
            </a>
          </div>
        </div>
      </ContentLayout>
    </footer>
  )
}

export default Footer
