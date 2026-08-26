'use client'

// React Imports
import { useState } from 'react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import SettingsLayout from '../settings-layout'

type NotificationRow = { type: string; email: boolean; app: boolean }
type NotificationSection = { heading: string; rows: NotificationRow[] }

const initialSections: NotificationSection[] = [
  {
    heading: 'Customer',
    rows: [
      { type: 'New customer sign up', email: true, app: true },
      { type: 'Customer account password reset', email: true, app: true },
      { type: 'Customer account invite', email: false, app: false }
    ]
  },
  {
    heading: 'Orders',
    rows: [
      { type: 'Order purchase', email: true, app: true },
      { type: 'Order cancelled', email: true, app: false },
      { type: 'Order refund request', email: false, app: true },
      { type: 'Order confirmation', email: true, app: false },
      { type: 'Payment error', email: true, app: false }
    ]
  },
  {
    heading: 'Shipping',
    rows: [
      { type: 'Picked up', email: true, app: true },
      { type: 'Shipping update', email: true, app: false },
      { type: 'Delivered', email: false, app: true }
    ]
  }
]

function NotificationSection({
  section,
  onToggle
}: {
  section: NotificationSection
  onToggle: (rowIdx: number, field: 'email' | 'app') => void
}) {
  return (
    <div className='space-y-3'>
      <h6 className='text-sm font-medium'>{section.heading}</h6>
      <div className='border-border overflow-hidden rounded-md border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>TYPE</TableHead>
              <TableHead>EMAIL</TableHead>
              <TableHead>APP</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {section.rows.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell className='w-[60%]'>{row.type}</TableCell>
                <TableCell>
                  <Checkbox
                    checked={row.email}
                    onCheckedChange={() => onToggle(idx, 'email')}
                    aria-label={`Email for ${row.type}`}
                  />
                </TableCell>
                <TableCell>
                  <Checkbox
                    checked={row.app}
                    onCheckedChange={() => onToggle(idx, 'app')}
                    aria-label={`App for ${row.type}`}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

const NotificationsView = () => {
  // States
  const [sections, setSections] = useState(initialSections)

  const toggle = (sectionIdx: number, rowIdx: number, field: 'email' | 'app') => {
    setSections(prev =>
      prev.map((sec, si) =>
        si !== sectionIdx
          ? sec
          : {
              ...sec,
              rows: sec.rows.map((row, ri) => (ri === rowIdx ? { ...row, [field]: !row[field] } : row))
            }
      )
    )
  }

  return (
    <SettingsLayout>
      <Card className='shadow-none'>
        <CardContent className='space-y-6 pt-6'>
          {sections.map((section, si) => (
            <NotificationSection key={si} section={section} onToggle={(ri, field) => toggle(si, ri, field)} />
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

export default NotificationsView
