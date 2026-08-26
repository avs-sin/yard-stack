'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import { RiInformationLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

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

const LocationsView = () => {
  // States
  const [fulfillOnline, setFulfillOnline] = useState(true)
  const [country, setCountry] = useState('US')
  const [address, setAddress] = useState('')
  const [apartment, setApartment] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [pinCode, setPinCode] = useState('')

  return (
    <SettingsLayout>
      <div className='space-y-6'>
        {/* Card 1: Location Name */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle>Location Name</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='location-name'>Location Name</Label>
              <Input id='location-name' placeholder='Shop location' />
            </div>

            <div className='flex items-center gap-2'>
              <Checkbox id='fulfill' checked={fulfillOnline} onCheckedChange={val => setFulfillOnline(val === true)} />
              <Label htmlFor='fulfill'>Fulfill online orders from this location</Label>
            </div>

            <div className='bg-info/10 border-info/20 flex items-start gap-3 rounded-lg border p-4 text-sm'>
              <RiInformationLine className='text-info mt-0.5 size-4 shrink-0' />
              <p className='font-medium'>
                This is your default location. To change whether you fulfill online orders from this location, select
                another default location first.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Address */}
        <Card className='shadow-none'>
          <CardHeader>
            <CardTitle>Address</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
              <div className='space-y-2 md:col-span-3'>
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
                  placeholder='123 Main St'
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='apartment'>Apartment, suite, etc.</Label>
                <Input
                  id='apartment'
                  placeholder='Apt 4B'
                  value={apartment}
                  onChange={e => setApartment(e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='phone'>Phone</Label>
                <Input
                  id='phone'
                  placeholder='+1 (555) 000-0000'
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='city'>City</Label>
                <Input id='city' placeholder='New York' value={city} onChange={e => setCity(e.target.value)} />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='state'>State</Label>
                <Input id='state' placeholder='NY' value={state} onChange={e => setState(e.target.value)} />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='pin-code'>PIN Code</Label>
                <Input
                  id='pin-code'
                  type='number'
                  placeholder='10001'
                  value={pinCode}
                  onChange={e => setPinCode(e.target.value)}
                />
              </div>
            </div>

            <div className='mt-6 flex justify-end gap-3'>
              <Button variant='secondary'>Discard</Button>
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </SettingsLayout>
  )
}

export default LocationsView
