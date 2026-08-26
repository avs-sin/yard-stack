'use client'

// React Imports
import { useState } from 'react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import CustomerTabLayout from '@/views/pages/customer/customer-overview/customer-tab-layout'

type NotificationType = 'email' | 'browser' | 'app'

const notificationTypes = [
  { id: 'new', label: 'New for you', defaultChecked: { email: true, browser: true, app: true } },
  { id: 'activity', label: 'Account activity', defaultChecked: { email: true, browser: false, app: true } },
  { id: 'browser', label: 'A new browser used to sign in', defaultChecked: { email: true, browser: true, app: false } },
  { id: 'device', label: 'A new device is linked', defaultChecked: { email: true, browser: false, app: false } }
]

const channels: NotificationType[] = ['email', 'browser', 'app']

type State = Record<string, Record<NotificationType, boolean>>

function buildInitialState(): State {
  return Object.fromEntries(
    notificationTypes.map(n => [
      n.id,
      { email: n.defaultChecked.email, browser: n.defaultChecked.browser, app: n.defaultChecked.app }
    ])
  )
}

const CustomerNotificationsView = () => {
  // States
  const [prefs, setPrefs] = useState<State>(buildInitialState)

  const toggle = (id: string, channel: NotificationType) => {
    setPrefs(prev => ({
      ...prev,
      [id]: { ...prev[id], [channel]: !prev[id][channel] }
    }))
  }

  return (
    <CustomerTabLayout activeTab='/customer/notifications'>
      <Card className='gap-0 shadow-none'>
        <CardHeader className='pb-6'>
          <h5 className='text-foreground text-lg font-medium'>Notifications</h5>
          <p className='text-muted-foreground text-sm'>You will receive notification for the below selected items.</p>
        </CardHeader>
        <div className='border-y'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='pl-6'>Type</TableHead>
                {channels.map(ch => (
                  <TableHead key={ch} className='capitalize last:pr-6'>
                    {ch}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {notificationTypes.map(n => (
                <TableRow key={n.id}>
                  <TableCell className='pl-6'>{n.label}</TableCell>
                  {channels.map(ch => (
                    <TableCell key={ch} className='last:pr-6'>
                      <Label htmlFor={`${n.id}-${ch}`} className='sr-only'>
                        {n.label} {ch}
                      </Label>
                      <Checkbox
                        id={`${n.id}-${ch}`}
                        checked={prefs[n.id][ch]}
                        onCheckedChange={() => toggle(n.id, ch)}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <CardContent className='pt-4'>
          <div className='flex gap-3'>
            <Button>Save Changes</Button>
            <Button variant='secondary' onClick={() => setPrefs(buildInitialState())}>
              Discard
            </Button>
          </div>
        </CardContent>
      </Card>
    </CustomerTabLayout>
  )
}

export default CustomerNotificationsView
