'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import {
  RiForbidLine,
  RiBuildingLine,
  RiCalendarLine,
  RiArrowDownSLine,
  RiMailLine,
  RiMapPinLine,
  RiMessageLine,
  RiPhoneLine,
  RiStarLine,
  RiUserLine
} from '@remixicon/react'

import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'

const dateRangeOptions = [
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Last 3 months', value: '3m' },
  { label: 'Last year', value: '1y' }
]

const quickStats = [
  { label: 'Products', value: '56' },
  { label: 'Orders', value: '1,847' },
  { label: 'Revenue', value: '$24,567' },
  { label: 'Rating', value: '98%' }
]

const recentProducts = [
  {
    name: 'iPhone 14 Pro',
    desc: 'Super Retina XDR display footnote Pro Motion technology',
    price: '$699',
    original: '$999',
    image: '/images/ecommerce-products/product-1.webp'
  },
  {
    name: 'Echo Dot (4th Gen)',
    desc: 'Echo Dot Smart speaker with Alexa',
    price: '$25',
    original: '$30',
    image: '/images/ecommerce-products/product-2.webp'
  },
  {
    name: 'Apple Watch Series 7',
    desc: 'Starlight Aluminum Case with Starlight Sport Band.',
    price: '$120',
    original: '$190',
    image: '/images/ecommerce-products/product-5.webp'
  },
  {
    name: 'Apple iPad',
    desc: '10.2-inch Retina Display, 64GB.',
    price: '$299',
    original: '$350',
    image: '/images/ecommerce-products/product-15.webp'
  }
]

const salesMetrics = [
  { label: 'This Month', value: '$12,426', bg: 'bg-primary/5', text: 'text-primary' },
  { label: 'Last Month', value: '$8,567', bg: 'bg-success/5', text: 'text-success' },
  { label: 'New Orders', value: '234', bg: 'bg-warning/5', text: 'text-warning' },
  { label: 'Cancelled', value: '12', bg: 'bg-destructive/5', text: 'text-destructive' }
]

const chartData = [
  { month: 'Jan', y2025: 2000, y2024: 20000 },
  { month: 'Feb', y2025: 10000, y2024: 14000 },
  { month: 'Mar', y2025: 5000, y2024: 68000 },
  { month: 'Apr', y2025: 30000, y2024: 50000 },
  { month: 'May', y2025: 72000, y2024: 90000 },
  { month: 'Jun', y2025: 48000, y2024: 42000 },
  { month: 'Jul', y2025: 95000, y2024: 95000 },
  { month: 'Aug', y2025: 78000, y2024: 78000 },
  { month: 'Sep', y2025: 68000, y2024: 105000 },
  { month: 'Oct', y2025: 95000, y2024: 38000 },
  { month: 'Nov', y2025: 120000, y2024: 35000 },
  { month: 'Dec', y2025: 132000, y2024: 62000 }
]

const contactInfo = [
  { icon: RiUserLine, label: 'Contact Person', value: 'lorine.hischke' },
  { icon: RiPhoneLine, label: 'Phone Number', value: '(583) 8745 8745' },
  { icon: RiMailLine, label: 'Email Address', value: 'vendor@techproduct.com' },
  { icon: RiBuildingLine, label: 'Company Name', value: 'Themeselection' },
  { icon: RiMapPinLine, label: 'Address', value: '530 Post Ct El Dorado Hills California' }
]

const storeInfo = [
  { label: 'Store Status', value: <Badge className='border-none bg-green-600/10 text-green-600'>Open</Badge> },
  { label: 'Member Since', value: 'Jan 2023' },
  { label: 'Last Active', value: '2 hours ago' },
  { label: 'Verification', value: <Badge className='bg-primary/10 text-primary border-none'>Verified</Badge> },
  { label: 'Featured', value: <Badge className='border-none bg-amber-600/10 text-amber-600'>Yes</Badge> }
]

const categoryBadges = [
  { label: 'Latest', className: 'border-none bg-blue-600/10 text-blue-600' },
  { label: 'Verified', className: 'border-none bg-green-600/10 text-green-600' },
  { label: 'Creative Tools', className: 'border-none bg-primary/10 text-primary' },
  { label: 'Computing Devices', className: 'border-none bg-purple-600/10 text-purple-600' },
  { label: 'Premium', className: 'border-none bg-amber-600/10 text-amber-600' }
]

const quickActions = [
  { icon: RiMessageLine, label: 'Send Message' },
  { icon: RiPhoneLine, label: 'Call Vendor' },
  { icon: RiMailLine, label: 'Send Email' },
  { icon: RiUserLine, label: 'Generate Report' }
]

const VendorDetailsView = () => {
  const [dateRange, setDateRange] = useState(dateRangeOptions[3])

  return (
    <div className='space-y-6'>
      {/* Vendor Header */}
      <Card className='shadow-none'>
        <CardContent>
          <div className='flex flex-col items-center gap-6 lg:flex-row'>
            <div className='flex flex-wrap items-center gap-4 max-sm:flex-col'>
              <div className='bg-muted flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full'>
                <img
                  src='/images/vendors/vendors-logo-7.webp'
                  alt='Jewelry Boutique'
                  className='size-full object-contain'
                />
              </div>
              <div className='*:max-sm:text-center'>
                <h4 className='text-foreground text-2xl font-semibold'>Jewelry Boutique</h4>
                <p className='text-muted-foreground mb-1 text-sm'>contact@jewelryboutique.com</p>
                <div className='mb-2 flex items-center gap-1'>
                  {[1, 2, 3, 4].map(i => (
                    <RiStarLine key={i} className='size-4 fill-amber-400 text-amber-400' />
                  ))}
                  <RiStarLine className='size-4 fill-amber-400/50 text-amber-400' />
                  <span className='text-muted-foreground ml-1 text-sm'>4.9 out of 5</span>
                </div>
                <Badge className='border-none bg-green-600/10 text-green-600'>Active</Badge>
              </div>
            </div>
            <div className='grid flex-1 grid-cols-2 gap-4 md:grid-cols-4 lg:ml-8'>
              {quickStats.map(s => (
                <div key={s.label} className='text-center'>
                  <div className='text-foreground text-2xl font-semibold'>{s.value}</div>
                  <div className='text-muted-foreground text-sm'>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className='grid grid-cols-1 gap-5 xl:grid-cols-3'>
        {/* Main Content */}
        <div className='space-y-5 xl:col-span-2'>
          {/* About */}
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>About</h5>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground text-sm'>
                The MacBook Pro is a high-performance laptop with Apple&apos;s M1 Pro/Max chips, offering excellent
                displays (Retina, ProMotion), long battery life, Magic Keyboard, large trackpad, and multiple ports
                (Thunderbolt, MagSafe). It&apos;s ideal for professionals needing power and portability, with sizes from
                13&quot; to 16&quot;.
              </p>
            </CardContent>
          </Card>

          {/* Recent Products */}
          <Card className='shadow-none'>
            <CardHeader className='flex flex-row items-center justify-between'>
              <h5 className='text-foreground text-lg font-medium'>Recent Products</h5>
              <Link href='  /products/list' className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
                View All
              </Link>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                {recentProducts.map(p => (
                  <div key={p.name} className='border-border flex items-center gap-3 rounded-lg border p-3'>
                    <div className='bg-muted flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full'>
                      <img src={p.image} alt={p.name} className='size-10 object-contain' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <h6 className='text-foreground truncate font-medium'>{p.name}</h6>
                      <p className='text-muted-foreground truncate text-xs'>{p.desc}</p>
                      <div className='mt-1 flex items-center gap-2'>
                        <span className='text-primary font-semibold'>{p.price}</span>
                        <span className='text-muted-foreground text-sm line-through'>{p.original}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sales Analytics */}
          <Card className='shadow-none'>
            <CardHeader className='flex flex-row items-center justify-between'>
              <h5 className='text-foreground text-lg font-medium'>Sales Analytics</h5>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant='outline' size='sm' className='gap-1.5 text-xs' />}>
                  <RiCalendarLine className='size-3.5' />
                  {dateRange.label}
                  <RiArrowDownSLine className='size-3.5' />
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  {dateRangeOptions.map(opt => (
                    <DropdownMenuItem key={opt.value} onClick={() => setDateRange(opt)}>
                      {opt.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className='space-y-6'>
              <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
                {salesMetrics.map(m => (
                  <div key={m.label} className={`rounded-lg p-4 text-center ${m.bg}`}>
                    <div className={`text-xl font-bold ${m.text}`}>{m.value}</div>
                    <div className='text-muted-foreground text-sm'>{m.label}</div>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width='100%' height={240}>
                <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id='gradient2025' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.3} />
                      <stop offset='95%' stopColor='#3b82f6' stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id='gradient2024' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#84cc16' stopOpacity={0.5} />
                      <stop offset='95%' stopColor='#84cc16' stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='4 4' stroke='hsl(var(--border))' vertical={false} />
                  <XAxis dataKey='month' tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={v => (v >= 1000 ? `${v / 1000}k` : String(v))}
                  />
                  <Tooltip
                    formatter={(v, name) => [`$${Number(v).toLocaleString()}`, name === 'y2025' ? '2025' : '2024']}
                  />
                  <Legend
                    verticalAlign='top'
                    align='right'
                    iconType='circle'
                    iconSize={8}
                    formatter={(name: string) => (name === 'y2025' ? '2025' : '2024')}
                  />
                  <Area type='monotone' dataKey='y2024' stroke='#84cc16' fill='url(#gradient2024)' strokeWidth={2} />
                  <Area type='monotone' dataKey='y2025' stroke='#3b82f6' fill='url(#gradient2025)' strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className='space-y-6'>
          {/* Contact Information */}
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Contact Information</h5>
            </CardHeader>
            <CardContent className='space-y-4'>
              {contactInfo.map(c => (
                <div key={c.label} className='flex items-start gap-2'>
                  <c.icon className='text-muted-foreground mt-0.5 size-5 shrink-0' />
                  <div>
                    <div className='font-medium'>{c.value}</div>
                    <div className='text-muted-foreground text-xs'>{c.label}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Store Information */}
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Store Information</h5>
            </CardHeader>
            <CardContent className='space-y-3'>
              {storeInfo.map(s => (
                <div key={s.label} className='flex items-center justify-between'>
                  <span className='text-foreground text-sm'>{s.label}</span>
                  <span className='text-sm'>{s.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Categories */}
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Categories</h5>
            </CardHeader>
            <CardContent>
              <div className='flex flex-wrap gap-2'>
                {categoryBadges.map(b => (
                  <Badge key={b.label} className={b.className}>
                    {b.label}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Quick Actions</h5>
            </CardHeader>
            <CardContent className='space-y-3'>
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                {quickActions.map(a => (
                  <Button key={a.label} variant='secondary' size='sm' className='w-full'>
                    <a.icon className='mr-1 size-4' />
                    {a.label}
                  </Button>
                ))}
              </div>
              <Separator />
              <Button
                variant='destructive'
                size='sm'
                className='bg-destructive/10 text-destructive hover:bg-destructive/20 w-full border-none shadow-none'
              >
                <RiForbidLine className='mr-1 size-4' />
                Suspend Vendor
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default VendorDetailsView
