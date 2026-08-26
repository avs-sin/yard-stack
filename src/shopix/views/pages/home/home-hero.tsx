import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'

import { Button } from '@/shopix/components/ui/button'
import { Card, CardContent } from '@/shopix/components/ui/card'
import { MotionPreset } from '@/shopix/components/ui/motion-preset'
import ContentLayout from '@/shopix/components/layout/content-layout'

const ctaButtonClass =
  'hover:bg-foreground dark:hover:bg-foreground hover:text-background dark:hover:text-background group'

const HomeHero = () => {
  return (
    <section className='scroll-mt-(--header-height) pt-8 sm:pt-10 lg:pt-14' id='hero-section'>
      <ContentLayout>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          <Card className='bg-muted shadow-none ring-0'>
            <CardContent className='space-y-4'>
              <div className='space-y-2'>
                <h2 className='text-4xl font-bold'>Tropical Mango</h2>
                <p className='text-lg'>
                  Ghost Energy 8.4 oz cases from Next Wave Beverage. Authentic flavors, zero sugars, ready for the Union
                  City cut-off.
                </p>
              </div>
              <Button
                variant='outline'
                size='lg'
                className={ctaButtonClass}
                render={<Link href='/store/product/sku_tropical_mango' />}
                nativeButton={false}
              >
                Order cases
                <ArrowRightIcon className='size-4 transition-transform duration-300 group-hover:translate-x-1/4' />
              </Button>
            </CardContent>
            <MotionPreset
              component='img'
              fade
              slide={{ direction: 'right', offset: 100 }}
              delay={0.3}
              transition={{ duration: 0.8 }}
              motionProps={{ src: '/images/ecommerce-products/tropical-mango.webp', alt: 'Ghost Tropical Mango' }}
              className='ms-auto mt-auto mb-7.5 w-40'
            />
          </Card>

          <Card className='justify-between bg-amber-600/10 shadow-none ring-0'>
            <MotionPreset
              component='img'
              fade
              slide={{ direction: 'up', offset: 100 }}
              delay={0.5}
              transition={{ duration: 0.8 }}
              motionProps={{ src: '/images/ecommerce-products/orange-cream.webp', alt: 'Ghost Orange Cream' }}
              className='ms-auto mb-6 w-36'
            />
            <CardContent className='space-y-4'>
              <h2 className='text-4xl font-bold'>Orange Cream</h2>
              <p className='text-lg'>Fresh orange and vanilla in a 24-pack case. Weekend cooler staple.</p>
              <Button
                variant='outline'
                size='lg'
                className={ctaButtonClass}
                render={<Link href='/store/product/sku_orange_cream' />}
                nativeButton={false}
              >
                Get Now
                <ArrowRightIcon className='size-4 transition-transform duration-300 group-hover:translate-x-1/4' />
              </Button>
            </CardContent>
          </Card>

          <div className='grid gap-4 sm:grid-cols-2 md:col-span-2 lg:col-span-1 lg:grid-cols-1'>
            <Card className='gap-0 bg-sky-600/10 pb-0 shadow-none ring-0'>
              <CardContent className='space-y-4'>
                <h2 className='text-2xl font-bold sm:text-3xl'>Welch’s Grape singles</h2>
                <Button
                  variant='outline'
                  size='lg'
                  className={ctaButtonClass}
                  render={<Link href='/store/product/sku_welch_grape' />}
                  nativeButton={false}
                >
                  Shop singles
                  <ArrowRightIcon className='size-4 transition-transform duration-300 group-hover:translate-x-1/4' />
                </Button>
              </CardContent>
              <MotionPreset
                component='img'
                fade
                slide={{ direction: 'down', offset: 100 }}
                delay={0.7}
                transition={{ duration: 0.8 }}
                motionProps={{ src: '/images/ecommerce-products/welchs-grape.webp', alt: 'Ghost Welch’s Grape' }}
                className='ms-auto -mt-8 w-28 md:-mt-6'
              />
            </Card>
            <Card className='bg-muted justify-between gap-0 pb-0 shadow-none ring-0'>
              <CardContent className='space-y-4'>
                <h2 className='text-2xl font-bold sm:text-3xl'>Browse the Ghost case catalog</h2>
                <Button
                  variant='outline'
                  size='lg'
                  className={ctaButtonClass}
                  render={<Link href='/store/shop' />}
                  nativeButton={false}
                >
                  Explore Now
                  <ArrowRightIcon className='size-4 transition-transform duration-300 group-hover:translate-x-1/4' />
                </Button>
              </CardContent>
              <MotionPreset
                component='img'
                fade
                slide={{ direction: 'down', offset: 100 }}
                delay={0.9}
                transition={{ duration: 0.8 }}
                motionProps={{
                  src: '/images/ecommerce-products/strawberry-watermelon.webp',
                  alt: 'Ghost Strawberry Watermelon'
                }}
                className='ms-auto w-28 max-sm:-mt-5 lg:-mt-4'
              />
            </Card>
          </div>
        </div>
      </ContentLayout>
    </section>
  )
}

export default HomeHero
