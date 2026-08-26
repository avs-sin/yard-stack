'use client'

// Third-party Imports
import { RiMore2Line, RiPencilLine, RiDeleteBin6Line } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import SettingsLayout from '../settings-layout'

type RateRow = { name: string; condition: string; price: string }
type ShippingZone = { avatar: string; zoneName: string; zoneLocation: string; rates: RateRow[] }

const shippingZones: ShippingZone[] = [
  {
    avatar: '/images/avatars/1.webp',
    zoneName: 'Domestic',
    zoneLocation: 'United States of America',
    rates: [
      { name: 'Weight', condition: '5kg–10kg', price: '$9' },
      { name: 'VAT', condition: '12%', price: '$25' },
      { name: 'Duty', condition: '—', price: '—' }
    ]
  },
  {
    avatar: '/images/avatars/4.webp',
    zoneName: 'International',
    zoneLocation: 'United States of America',
    rates: [
      { name: 'Weight', condition: '5kg–10kg', price: '$19' },
      { name: 'VAT', condition: '12%', price: '$25' },
      { name: 'Duty', condition: 'Japan', price: '$49' }
    ]
  }
]

function ZoneCard({ zone }: { zone: ShippingZone }) {
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div className='bg-muted flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full'>
            <img src={zone.avatar} alt={zone.zoneName} className='size-full object-cover' />
          </div>
          <div>
            <p className='text-sm font-medium'>{zone.zoneName}</p>
            <p className='text-muted-foreground text-xs'>{zone.zoneLocation}</p>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <Button variant='ghost' size='icon-sm'>
            <RiPencilLine className='text-muted-foreground size-4' />
          </Button>
          <Button variant='ghost' size='icon-sm'>
            <RiDeleteBin6Line className='text-muted-foreground size-4' />
          </Button>
        </div>
      </div>

      <div className='border-border overflow-hidden rounded-md border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>RATE NAME</TableHead>
              <TableHead>CONDITION</TableHead>
              <TableHead>PRICE</TableHead>
              <TableHead>ACTIONS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {zone.rates.map((rate, idx) => (
              <TableRow key={idx}>
                <TableCell>{rate.name}</TableCell>
                <TableCell>{rate.condition}</TableCell>
                <TableCell>{rate.price}</TableCell>
                <TableCell>
                  <Button variant='ghost' size='icon-sm'>
                    <RiMore2Line className='text-muted-foreground size-4' />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div>
        <Button variant='secondary' size='sm'>
          Add Rate
        </Button>
      </div>
    </div>
  )
}

const ShippingView = () => {
  return (
    <SettingsLayout>
      <Card className='shadow-none'>
        <CardHeader className='flex flex-row items-start justify-between gap-4'>
          <div>
            <CardTitle className='text-lg'>Shipping zones</CardTitle>
            <p className='text-muted-foreground mt-1 text-sm'>
              Choose where you ship and how much you charge for shipping at checkout.
            </p>
          </div>
          <Button variant='link' className='text-primary h-auto p-0 text-sm'>
            Create zone
          </Button>
        </CardHeader>
        <CardContent className='space-y-8'>
          {shippingZones.map((zone, idx) => (
            <ZoneCard key={idx} zone={zone} />
          ))}

          <div className='flex justify-end gap-3'>
            <Button variant='secondary'>Discard</Button>
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </SettingsLayout>
  )
}

export default ShippingView
