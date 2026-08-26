'use client'

// React Imports
import { useId, useState } from 'react'

// Third-party Imports
import { RiCheckboxCircleLine, RiMoneyDollarCircleLine, RiChat3Line } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { RadioGroupItem, RadioGroup } from '@/components/ui/radio-group'

const plans = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: '$10/user',
    description: 'Includes 20GB individual data.',
    features: ['32+ integrations', 'Basic reporting', '20GB individual data', 'Basic support']
  },
  {
    id: 'starter',
    name: 'Starter Package',
    price: '$12/user',
    description: 'Comes with 512GB personal data.',
    features: [
      '35+ integrations available',
      'Essential reporting features',
      '512GB personal data included',
      'Standard support services'
    ]
  }
]

const UpgradeCard = () => {
  // States
  const id = useId()
  const [open, setOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('basic')

  return (
    <>
      <Card className='to-primary from-primary/80 text-primary-foreground bg-linear-to-br shadow-none'>
        <CardContent className='space-y-4'>
          <div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
            <div className='space-y-2'>
              <h5 className='text-lg font-medium'>Upgrade to premium</h5>
              <p className='text-primary-foreground/80 text-sm'>
                Upgrade customer to premium membership to access pro features.
              </p>
            </div>
            <img src='/images/rocket.webp' className='m-4 w-19' alt='3dRocket' />
          </div>
          <Button variant='secondary' className='w-full' onClick={() => setOpen(true)}>
            Select Plan
          </Button>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className='hidden' />
        <DialogContent className='sm:max-w-2xl'>
          <DialogHeader>
            <div className='flex items-center gap-4'>
              <div className='bg-muted flex size-12 items-center justify-center rounded-lg'>
                <RiMoneyDollarCircleLine className='size-6' />
              </div>
              <div>
                <DialogTitle>Select Plan</DialogTitle>
                <p className='text-muted-foreground text-sm'>Simple and flexible per-user pricing</p>
              </div>
            </div>
          </DialogHeader>
          <RadioGroup
            value={selectedPlan}
            onValueChange={setSelectedPlan}
            className='grid grid-cols-1 gap-4 sm:grid-cols-2'
          >
            {plans.map(plan => (
              <div
                key={plan.id}
                className='border-input has-focus-visible:border-ring has-focus-visible:ring-ring/50 has-data-checked:border-primary relative rounded-lg border p-5 shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:ring-3'
              >
                <RadioGroupItem
                  value={plan.id}
                  id={`${id}-${plan.id}`}
                  className='absolute end-3 top-3 shrink-0 data-checked:border-0'
                  aria-label={`plan-radio-${plan.id}`}
                  aria-describedby={`${id}-${plan.id}-description`}
                />
                <Label
                  htmlFor={`${id}-${plan.id}`}
                  className='flex cursor-pointer flex-col items-start after:absolute after:inset-0'
                >
                  <div className='mb-3 w-full space-y-1'>
                    <p className='font-medium'>{plan.name}</p>
                    <p className='text-primary text-2xl font-semibold'>{plan.price}</p>
                    <p id={`${id}-${plan.id}-description`} className='text-muted-foreground text-sm'>
                      {plan.description}
                    </p>
                  </div>
                  <ul className='space-y-2'>
                    {plan.features.map(f => (
                      <li key={f} className='text-muted-foreground flex items-center gap-2 text-sm'>
                        <RiCheckboxCircleLine className='text-primary shrink-0' />
                        {f}
                      </li>
                    ))}
                  </ul>
                </Label>
              </div>
            ))}
          </RadioGroup>
          <DialogFooter className='items-center justify-between sm:flex-row sm:justify-between'>
            <Button variant='secondary'>
              <RiChat3Line className='mr-2 size-4' />
              Chat with us
            </Button>
            <div className='flex gap-2'>
              <Button variant='outline' onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Purchase Now</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default UpgradeCard
