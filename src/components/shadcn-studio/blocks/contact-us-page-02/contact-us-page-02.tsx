import { Card, CardContent } from '@/components/ui/card'

import ContactForm from '@/components/shadcn-studio/blocks/contact-us-page-02/contact-form'
import { RiPhoneLine, RiMailLine, RiMapPinLine } from "@remixicon/react"

const ContactUs = () => {
  return (
    <section className='bg-muted py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-12 space-y-4 text-center sm:mb-16 lg:mb-24'>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>How Can We Help?</h2>
          <p className='text-muted-foreground text-xl'>
            Case quotes, new accounts, and Ghost Energy restocks — the Next Wave Beverage wholesale desk is here.
          </p>
        </div>

        <Card className='shadow-none'>
          <CardContent className='grid gap-6 md:grid-cols-6'>
            <Card className='bg-primary py-8 shadow-none md:col-span-3 xl:col-span-2'>
              <CardContent className='text-primary-foreground space-y-7 px-6'>
                <div className='space-y-2'>
                  <h2 className='text-2xl font-semibold'>Contact Information</h2>
                  <p className='text-base'>
                    Next Wave Beverage ships Ghost Energy cases from our Union City warehouse to Bay Area restaurants
                    and retailers.
                  </p>
                </div>

                <div className='space-y-7'>
                  {/* Phone */}
                  <div className='flex items-start gap-4 text-lg font-semibold'>
                    <RiPhoneLine className='size-7 shrink-0' />
                    Phone not provided
                  </div>

                  {/* Email */}
                  <div className='flex items-start gap-4'>
                    <RiMailLine className='size-7 shrink-0' />
                    <a className='text-lg font-semibold' href='mailto:orders@nextwave.local'>
                      orders@nextwave.local
                    </a>
                  </div>

                  {/* Address */}
                  <div className='flex items-start gap-4 text-lg font-semibold'>
                    <RiMapPinLine className='size-7 shrink-0' />
                    <address className='not-italic'>800 Warehouse Way, Union City, CA 94587</address>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Form Section */}
            <div className='self-center md:col-span-3 xl:col-span-4'>
              <ContactForm />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default ContactUs
