'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import {
  RiVerifiedBadgeLine,
  RiMoneyDollarCircleLine,
  RiGiftLine,
  RiInfinityLine,
  RiRocketLine,
  RiSendPlaneLine,
  RiUserLine
} from '@remixicon/react'

// Type Imports
import type { Referral } from '@/types/referral'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import ReferralTable from './table/referral-table'

const statCards = [
  {
    value: '$554.40',
    label: 'Ghost Energy restocks',
    icon: RiMoneyDollarCircleLine,
    bg: 'bg-primary/10',
    color: 'text-primary'
  },
  { value: '$0', label: 'Unpaid Earning', icon: RiGiftLine, bg: 'bg-success/10', color: 'text-success' },
  { value: '3', label: 'Accounts', icon: RiUserLine, bg: 'bg-destructive/10', color: 'text-destructive' },
  { value: '6', label: 'July–August orders', icon: RiInfinityLine, bg: 'bg-info/10', color: 'text-info' }
]

const howToSteps = [
  { icon: RiRocketLine, desc: 'Create & validate your referral link and get', highlight: '$50' },
  { icon: RiVerifiedBadgeLine, desc: 'For every new signup you get', highlight: '10%' },
  { icon: RiSendPlaneLine, desc: 'Get other friends to generate link and get', highlight: '$100' }
]

// Props
type Props = {
  referrals: Referral[]
}

const ReferralsView = ({ referrals }: Props) => {
  // States
  const [email, setEmail] = useState('')
  const [referralLink] = useState('https://example.com/ref/abc123')

  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-2 gap-6 lg:grid-cols-4'>
        {statCards.map(card => {
          const Icon = card.icon

          return (
            <Card key={card.label} className='shadow-none'>
              <CardContent className='flex items-center justify-between gap-2 max-sm:flex-col'>
                <div className='space-y-1 max-sm:order-1'>
                  <h5 className='text-lg font-medium'>{card.value}</h5>
                  <p className='text-muted-foreground text-sm'>{card.label}</p>
                </div>
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full max-sm:order-0 ${card.bg}`}
                >
                  <Icon className={`size-5 ${card.color}`} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-5'>
        <Card className='shadow-none lg:col-span-3'>
          <CardHeader>
            <CardTitle className='text-lg'>How to use</CardTitle>
            <p className='text-muted-foreground text-sm'>Integrate your referral code in 3 easy steps.</p>
          </CardHeader>
          <CardContent>
            <div className='flex flex-col items-center justify-between gap-6 md:flex-row'>
              {howToSteps.map((step, idx) => {
                const Icon = step.icon

                return (
                  <div key={idx} className='flex flex-col items-center gap-3 text-center'>
                    <div className='border-primary/30 text-primary flex size-16 items-center justify-center rounded-full border border-dashed'>
                      <Icon className='size-8' />
                    </div>
                    <p className='text-muted-foreground text-sm'>{step.desc}</p>
                    <h6 className='text-primary text-lg font-semibold'>{step.highlight}</h6>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className='shadow-none lg:col-span-2'>
          <CardContent className='space-y-6'>
            <div className='space-y-3'>
              <h5 className='text-lg font-medium'>Invite your friends</h5>
              <div className='space-y-2'>
                <Label htmlFor='invite-email'>Enter friend&apos;s email address and invite them</Label>
                <div className='flex gap-2'>
                  <Input
                    id='invite-email'
                    placeholder='friend@example.com'
                    type='email'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <Button>Submit</Button>
                </div>
              </div>
            </div>

            <div className='space-y-3'>
              <h5 className='text-lg font-medium'>Share the referral link</h5>
              <div className='space-y-2'>
                <Label htmlFor='referral-link'>Share referral link in social media</Label>
                <div className='flex gap-2'>
                  <Input id='referral-link' value={referralLink} readOnly className='flex-1' />
                  <Button size='icon' className='shrink-0 bg-blue-600 hover:bg-blue-700' aria-label='Share on Facebook'>
                    <span className='text-xs font-bold'>f</span>
                  </Button>
                  <Button size='icon' className='shrink-0 bg-sky-500 hover:bg-sky-600' aria-label='Share on Twitter'>
                    <span className='text-xs font-bold'>𝕏</span>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ReferralTable data={referrals} />
    </div>
  )
}

export default ReferralsView
