// Third-party Imports
import { TruckIcon, DollarSignIcon, ArrowRightLeftIcon } from 'lucide-react'

// Component Imports
import { Card, CardContent } from '@/shopix/components/ui/card'
import ContentLayout from '@/shopix/components/layout/content-layout'

const benefits = [
  {
    icon: TruckIcon,
    title: 'Union City cut-off',
    description: 'Published Ghost cases ship from the Next Wave warehouse on the Friday restock cycle.'
  },
  {
    icon: DollarSignIcon,
    title: 'Wholesale quote',
    description: 'Case prices are quotes only. This storefront does not charge a card.'
  },
  {
    icon: ArrowRightLeftIcon,
    title: 'Trade terms',
    description: 'Net terms on approved accounts. Scheduled flavors stay visible until they go live.'
  }
]

const HomeBenefits = () => {
  return (
    <section className='pb-8'>
      <ContentLayout>
        <div className='grid gap-4 md:grid-cols-3 lg:gap-6'>
          {benefits.map(benefit => (
            <Card key={benefit.title}>
              <CardContent className='flex gap-4 max-lg:flex-col lg:gap-6'>
                <span className='bg-muted text-primary flex size-12 shrink-0 items-center justify-center rounded-full'>
                  <benefit.icon className='size-6' />
                </span>
                <div className='space-y-1.5'>
                  <h3 className='text-xl font-semibold'>{benefit.title}</h3>
                  <p className='text-muted-foreground text-lg'>{benefit.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ContentLayout>
    </section>
  )
}

export default HomeBenefits
