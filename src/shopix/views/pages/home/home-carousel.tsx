// Component Imports
import { Button } from '@/shopix/components/ui/button'
import { Marquee } from '@/shopix/components/ui/marquee'
import ContentLayout from '@/shopix/components/layout/content-layout'

const galleryImages = [
  { src: '/images/ecommerce-products/tropical-mango.webp', alt: 'Ghost Tropical Mango' },
  { src: '/images/ecommerce-products/orange-cream.webp', alt: 'Ghost Orange Cream' },
  { src: '/images/ecommerce-products/welchs-grape.webp', alt: 'Ghost Welch’s Grape' },
  { src: '/images/ecommerce-products/original-grape-og.webp', alt: 'Ghost Original Grape OG' },
  { src: '/images/ecommerce-products/strawberry-watermelon.webp', alt: 'Ghost Strawberry Watermelon' }
]

const HomeCarousel = () => {
  return (
    <section className='py-8 sm:py-16 lg:py-24' id='community'>
      <ContentLayout>
        <h2 className='text-center text-2xl font-bold lg:text-3xl'>Ghost Energy 8.4 oz lineup</h2>
      </ContentLayout>

      <div className='relative'>
        <div className='from-background pointer-events-none absolute inset-y-0 left-0 z-1 w-15 bg-linear-to-r to-transparent max-sm:hidden' />
        <div className='from-background pointer-events-none absolute inset-y-0 right-0 z-1 w-10 bg-linear-to-l to-transparent max-sm:hidden' />
        <div className='w-full overflow-hidden'>
          <Marquee className='flex gap-4 py-8' pauseOnHover>
            {galleryImages.map(image => (
              <div key={image.src} className='h-63.5 w-63.5 shrink-0 overflow-hidden rounded-lg bg-muted'>
                <img src={image.src} alt={image.alt} className='size-full object-contain' />
              </div>
            ))}
          </Marquee>
        </div>
      </div>

      <ContentLayout className='text-center'>
        <Button variant='outline' size='lg' className='gap-1.5 shadow-sm' render={<a href='/store/shop' />} nativeButton={false}>
          Shop Ghost cases
        </Button>
      </ContentLayout>
    </section>
  )
}

export default HomeCarousel
