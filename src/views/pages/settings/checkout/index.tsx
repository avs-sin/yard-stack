'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import { RiInformationLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroupItem, RadioGroup } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'

import SettingsLayout from '../settings-layout'

type FieldOption = { value: string; label: string }

const contactOptions: FieldOption[] = [
  { value: 'phone', label: 'Phone number' },
  { value: 'email', label: 'Email' }
]

const fullNameOptions: FieldOption[] = [
  { value: 'last_name', label: 'Only require last name' },
  { value: 'first_last_name', label: 'Require first and last name' }
]

const triOptions: FieldOption[] = [
  { value: 'dont_include', label: "Don't include" },
  { value: 'optional', label: 'Optional' },
  { value: 'required', label: 'Required' }
]

function RadioSection({
  label,
  name,
  value,
  onChange,
  options
}: {
  label: string
  name: string
  value: string
  onChange: (v: string) => void
  options: FieldOption[]
}) {
  return (
    <div className='space-y-3'>
      <p className='text-sm font-medium'>{label}</p>
      <RadioGroup value={value} onValueChange={onChange} className='flex flex-col gap-2'>
        {options.map(opt => (
          <div key={opt.value} className='flex items-center gap-2'>
            <RadioGroupItem value={opt.value} id={`${name}-${opt.value}`} />
            <Label htmlFor={`${name}-${opt.value}`}>{opt.label}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}

const CheckoutView = () => {
  // States
  const [contactMethod, setContactMethod] = useState('phone')
  const [fullName, setFullName] = useState('last_name')
  const [companyName, setCompanyName] = useState('dont_include')
  const [addressLine2, setAddressLine2] = useState('dont_include')
  const [shippingPhone, setShippingPhone] = useState('dont_include')

  return (
    <SettingsLayout>
      <div className='space-y-6'>
        {/* Card 1: Customer contact method */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Customer contact method</CardTitle>
            <CardDescription>Select what contact method customers use to check out.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <RadioGroup value={contactMethod} onValueChange={setContactMethod} className='flex flex-col gap-3'>
              {contactOptions.map(opt => (
                <div key={opt.value} className='flex items-center gap-2'>
                  <RadioGroupItem value={opt.value} id={`contact-${opt.value}`} />
                  <Label htmlFor={`contact-${opt.value}`}>{opt.label}</Label>
                </div>
              ))}
            </RadioGroup>
            <div className='bg-info/10 border-info/20 flex items-start gap-3 rounded-lg border p-4 text-sm'>
              <RiInformationLine className='text-info mt-0.5 size-4 shrink-0' />
              <p className='font-medium'>To send SMS updates, you need to install an SMS App.</p>
            </div>
            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Customer information */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Customer information</CardTitle>
          </CardHeader>
          <CardContent className='space-y-6'>
            <RadioSection
              label='Full name'
              name='fullName'
              value={fullName}
              onChange={setFullName}
              options={fullNameOptions}
            />

            <Separator />

            <RadioSection
              label='Company name'
              name='companyName'
              value={companyName}
              onChange={setCompanyName}
              options={triOptions}
            />

            <Separator />

            <RadioSection
              label='Address line 2 (apartment, unit, etc.)'
              name='addressLine2'
              value={addressLine2}
              onChange={setAddressLine2}
              options={triOptions}
            />

            <Separator />

            <RadioSection
              label='Shipping address phone number'
              name='shippingPhone'
              value={shippingPhone}
              onChange={setShippingPhone}
              options={triOptions}
            />

            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </SettingsLayout>
  )
}

export default CheckoutView
