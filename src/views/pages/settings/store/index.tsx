'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import { RiBellLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupInput, InputGroupAddon } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { getStoreSettingsDefaults } from '@/lib/caseflow-brand'

import SettingsLayout from '../settings-layout'

const countryItems = [
  { label: 'Australia', value: 'AU' },
  { label: 'Bangladesh', value: 'BD' },
  { label: 'Brazil', value: 'BR' },
  { label: 'Canada', value: 'CA' },
  { label: 'China', value: 'CN' },
  { label: 'France', value: 'FR' },
  { label: 'Germany', value: 'DE' },
  { label: 'India', value: 'IN' },
  { label: 'Indonesia', value: 'ID' },
  { label: 'Japan', value: 'JP' },
  { label: 'Mexico', value: 'MX' },
  { label: 'Philippines', value: 'PH' },
  { label: 'Russian Federation', value: 'RU' },
  { label: 'South Africa', value: 'ZA' },
  { label: 'Thailand', value: 'TH' },
  { label: 'Turkey', value: 'TR' },
  { label: 'Ukraine', value: 'UA' },
  { label: 'United Arab Emirates', value: 'AE' },
  { label: 'United Kingdom', value: 'GB' },
  { label: 'United States', value: 'US' }
]

const timezoneItems = [
  { label: '(GMT-12:00) International Date Line West', value: 'GMT-12' },
  { label: '(GMT-11:00) Midway Island Samoa', value: 'GMT-11' },
  { label: '(GMT-10:00) Hawaii', value: 'GMT-10' },
  { label: '(GMT-09:00) Alaska', value: 'GMT-09' },
  { label: '(GMT-08:00) Pacific Time (US & Canada)', value: 'GMT-08' },
  { label: '(GMT-07:00) Mountain Time (US & Canada)', value: 'GMT-07' },
  { label: '(GMT-06:00) Central Time (US & Canada)', value: 'GMT-06' },
  { label: '(GMT-05:00) Eastern Time (US & Canada)', value: 'GMT-05' },
  { label: '(GMT-04:00) Atlantic Time (Canada)', value: 'GMT-04' }
]

const unitSystemItems = [
  { label: 'Metric', value: 'metric' },
  { label: 'Imperial', value: 'imperial' },
  { label: 'US Customary', value: 'us_customary' },
  { label: 'International System', value: 'international' }
]

const weightUnitItems = [
  { label: 'Kilograms', value: 'kg' },
  { label: 'Pounds', value: 'lb' },
  { label: 'Grams', value: 'g' },
  { label: 'Milligrams', value: 'mg' }
]

const currencyItems = [
  { label: 'USD', value: 'USD' },
  { label: 'Euro', value: 'EUR' },
  { label: 'Pound', value: 'GBP' },
  { label: 'Bitcoin', value: 'BTC' }
]

const StoreDetailsView = () => {
  const { session } = useCaseflowSession()
  const defaults = getStoreSettingsDefaults(session?.role)

  const [storeName, setStoreName] = useState(defaults.storeName)
  const [phone, setPhone] = useState(defaults.phone)
  const [contactEmail, setContactEmail] = useState(defaults.contactEmail)
  const [senderEmail, setSenderEmail] = useState(defaults.senderEmail)

  const [legalName, setLegalName] = useState(defaults.legalName)
  const [country, setCountry] = useState('US')
  const [address, setAddress] = useState(defaults.address)
  const [apartment, setApartment] = useState('')
  const [city, setCity] = useState(defaults.city)
  const [state, setState] = useState(defaults.state)
  const [pinCode, setPinCode] = useState(defaults.pinCode)

  const [timezone, setTimezone] = useState(defaults.timezone)
  const [unitSystem, setUnitSystem] = useState('us_customary')
  const [weightUnit, setWeightUnit] = useState('lb')

  const [currency, setCurrency] = useState('USD')

  const [orderPrefix, setOrderPrefix] = useState('5430')
  const [orderSuffix, setOrderSuffix] = useState(defaults.orderSuffix)

  return (
    <SettingsLayout>
      <div className='space-y-6'>
        {/* Card 1: Profile */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Profile</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='store-name'>Store Name</Label>
                <Input
                  id='store-name'
                  type='text'
                  placeholder={defaults.storeName}
                  value={storeName}
                  onChange={e => setStoreName(e.target.value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='phone'>Phone</Label>
                <Input
                  id='phone'
                  type='text'
                  placeholder='+(123) 456-7890'
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='contact-email'>Store contact email</Label>
                <Input
                  id='contact-email'
                  type='email'
                  placeholder={defaults.contactEmail}
                  value={contactEmail}
                  onChange={e => setContactEmail(e.target.value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='sender-email'>Sender email</Label>
                <Input
                  id='sender-email'
                  type='email'
                  placeholder={defaults.senderEmail}
                  value={senderEmail}
                  onChange={e => setSenderEmail(e.target.value)}
                />
              </div>
            </div>
            <div className='border-warning/20 bg-warning/10 text-warning flex items-start gap-3 rounded-lg border p-4 text-sm'>
              <RiBellLine className='mt-0.5 size-4 shrink-0' />
              <p className='font-medium'>Confirm that you have access to {defaults.senderEmail} in sender email settings.</p>
            </div>
            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Billing Information */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Billing Information</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='legal-name'>Legal business name</Label>
                <Input
                  id='legal-name'
                  type='text'
                  placeholder={defaults.legalName}
                  value={legalName}
                  onChange={e => setLegalName(e.target.value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='country'>Country/region</Label>
                <Select items={countryItems} value={country} onValueChange={val => setCountry(val ?? 'US')}>
                  <SelectTrigger id='country' className='w-full'>
                    <SelectValue placeholder='Select country' />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {countryItems.map(item => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='address'>Address</Label>
                <Input
                  id='address'
                  type='text'
                  placeholder={defaults.address}
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='apartment'>Apartment, suite, etc.</Label>
                <Input
                  id='apartment'
                  type='text'
                  placeholder='Apt 4B'
                  value={apartment}
                  onChange={e => setApartment(e.target.value)}
                />
              </div>
              <div className='grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-3'>
                <div className='space-y-2'>
                  <Label htmlFor='city'>City</Label>
                  <Input
                    id='city'
                    type='text'
                    placeholder={defaults.city}
                    value={city}
                    onChange={e => setCity(e.target.value)}
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='state'>State</Label>
                  <Input
                    id='state'
                    type='text'
                    placeholder={defaults.state}
                    value={state}
                    onChange={e => setState(e.target.value)}
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='pin-code'>PIN Code</Label>
                  <Input
                    id='pin-code'
                    type='text'
                    placeholder={defaults.pinCode}
                    value={pinCode}
                    onChange={e => setPinCode(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Time zone and units of measurement */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Time zone and units of measurement</CardTitle>
            <CardDescription>Used to calculate product prices, shipping weights, and order times.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='space-y-2 md:col-span-2'>
                <Label htmlFor='timezone'>Time zone</Label>
                <Select items={timezoneItems} value={timezone} onValueChange={val => setTimezone(val ?? 'GMT-05')}>
                  <SelectTrigger id='timezone' className='w-full'>
                    <SelectValue placeholder='Select timezone' />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {timezoneItems.map(item => (
                        <SelectItem className='*:text-wrap' key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='unit-system'>Unit system</Label>
                <Select
                  items={unitSystemItems}
                  value={unitSystem}
                  onValueChange={val => setUnitSystem(val ?? 'metric')}
                >
                  <SelectTrigger id='unit-system' className='w-full'>
                    <SelectValue placeholder='Select unit system' />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {unitSystemItems.map(item => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='weight-unit'>Default weight unit</Label>
                <Select items={weightUnitItems} value={weightUnit} onValueChange={val => setWeightUnit(val ?? 'kg')}>
                  <SelectTrigger id='weight-unit' className='w-full'>
                    <SelectValue placeholder='Select weight unit' />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {weightUnitItems.map(item => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 4: Store currency */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Store currency</CardTitle>
            <CardDescription>The currency your products are sold in.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='currency'>Currency</Label>
              <Select items={currencyItems} value={currency} onValueChange={val => setCurrency(val ?? 'USD')}>
                <SelectTrigger id='currency' className='w-full'>
                  <SelectValue placeholder='Select currency' />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {currencyItems.map(item => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 5: Order ID format */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle className='text-lg'>Order ID format</CardTitle>
            <CardDescription>
              Shown on the Orders page, customer pages, and customer order notifications to identify orders.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='order-prefix'>Prefix</Label>
                <InputGroup>
                  <InputGroupAddon>#</InputGroupAddon>
                  <InputGroupInput
                    id='order-prefix'
                    type='number'
                    placeholder='1001'
                    value={orderPrefix}
                    onChange={e => setOrderPrefix(e.target.value)}
                  />
                </InputGroup>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='order-suffix'>Suffix</Label>
                <Input
                  id='order-suffix'
                  type='text'
                  placeholder='e.g. -A'
                  value={orderSuffix}
                  onChange={e => setOrderSuffix(e.target.value)}
                />
              </div>
            </div>
            <p className='text-muted-foreground mt-2 text-sm'>
              Restaurant restocks use 5431–5436. Ghost Energy purchase orders keep the -GHOST suffix.
            </p>
            <div className='flex justify-end'>
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </SettingsLayout>
  )
}

export default StoreDetailsView
