import type { ReactElement } from 'react'
import { Button } from '@/components/ui/button'
import { RiArrowRightLine } from "@remixicon/react"

type StatItem = {
  icon: ReactElement
  value: string
  description: string
}[]

const AboutUs = ({
  stats,
  heading = 'About Next Wave Beverage',
  description = 'Next Wave Beverage is the Union City distributor for Ghost Energy. We keep 8.4 oz RTD cases moving to restaurants like Tuscan Cove — published SKUs, case pricing, and dock delivery.',
  ctaHref = '/store/contact',
  ctaLabel = 'Talk to wholesale',
  imageSrc = 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=80',
  imageAlt = 'Beverage warehouse ready for case-pack outbound'
}: {
  stats: StatItem
  heading?: string
  description?: string
  ctaHref?: string
  ctaLabel?: string
  imageSrc?: string
  imageAlt?: string
}) => {
  return (
    <section className='bg-muted py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mb-12 space-y-4 text-center md:mb-16 lg:mb-24'>
          <h2 className='text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl'>{heading}</h2>
          <p className='text-muted-foreground text-xl'>{description}</p>
          <Button size='lg' className='group' render={<a href={ctaHref} />} nativeButton={false}>
            {ctaLabel}
            <RiArrowRightLine className='transition-transform duration-200 group-hover:translate-x-0.5' />
          </Button>
        </div>

        {/* Video player and stats */}
        <div className='relative mb-8 h-full w-full max-lg:space-y-6 sm:mb-16 lg:mb-24'>
          <img
            src={imageSrc}
            alt={imageAlt}
            className='mx-auto h-80 w-full rounded-lg bg-zinc-950 object-contain sm:h-96'
          />

          {/* Stats card overlapping the video section */}
          <div className='bg-background grid gap-10 rounded-lg border p-8 sm:max-lg:grid-cols-2 lg:absolute lg:-bottom-25 lg:left-1/2 lg:w-3/4 lg:-translate-x-1/2 lg:grid-cols-4 lg:px-10 xl:w-max'>
            {stats.map((stat, index) => (
              <div key={index} className='flex flex-col items-center justify-center gap-2.5 text-center'>
                <div className='flex size-7 items-center justify-center [&>svg]:size-7'>{stat.icon}</div>
                <span className='text-2xl font-semibold'>{stat.value}</span>
                <p className='text-muted-foreground text-lg'>{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
