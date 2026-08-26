'use client'

import Link from 'next/link'

import { RiBuildingLine, RiMailLine, RiMapPinLine, RiUserLine } from '@remixicon/react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import GhostEnergyLogo from '@/assets/svg/ghost-energy-logo'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { useCaseflowSession } from '@/contexts/caseflow-session-context'
import { getGhostManufacturerProfile } from '@/fake-db/caseflow/manufacturer-profile'

const profile = getGhostManufacturerProfile()

const VendorDetailsView = () => {
  const { session } = useCaseflowSession()
  const productsHref = session?.role === 'manufacturer' ? '/manufacturer/products' : '/distributor/products'

  return (
    <div className='space-y-6'>
      <Card className='shadow-none'>
        <CardContent>
          <div className='flex flex-col items-center gap-6 lg:flex-row'>
            <div className='flex flex-wrap items-center gap-4 max-sm:flex-col'>
              <div className='bg-muted flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full'>
                <GhostEnergyLogo className='size-16' />
              </div>
              <div className='*:max-sm:text-center'>
                <h4 className='text-foreground text-2xl font-semibold'>{profile.name}</h4>
                <p className='text-muted-foreground mb-1 text-sm'>{profile.email}</p>
                <Badge className='border-none bg-green-600/10 text-green-600'>Active</Badge>
              </div>
            </div>
            <div className='grid flex-1 grid-cols-2 gap-4 md:grid-cols-3 lg:ml-8'>
              <div className='text-center'>
                <div className='text-foreground text-2xl font-semibold'>{profile.productCount}</div>
                <div className='text-muted-foreground text-sm'>SKUs</div>
              </div>
              <div className='text-center'>
                <div className='text-foreground text-2xl font-semibold'>{profile.orderCount}</div>
                <div className='text-muted-foreground text-sm'>Purchase orders</div>
              </div>
              <div className='text-center'>
                <div className='text-foreground text-2xl font-semibold'>{profile.revenue}</div>
                <div className='text-muted-foreground text-sm'>July–August</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className='grid grid-cols-1 gap-5 xl:grid-cols-3'>
        <div className='space-y-5 xl:col-span-2'>
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>About</h5>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground text-sm'>{profile.about}</p>
            </CardContent>
          </Card>

          <Card className='shadow-none'>
            <CardHeader className='flex flex-row items-center justify-between'>
              <h5 className='text-foreground text-lg font-medium'>Ghost Energy SKUs</h5>
              <Link href={productsHref} className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
                View catalog
              </Link>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                {profile.recentProducts.map(product => (
                  <div key={product.name} className='border-border flex items-center gap-3 rounded-lg border p-3'>
                    <div className='bg-muted flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full'>
                      <img src={product.image} alt={product.name} className='size-10 object-contain' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <h6 className='text-foreground truncate font-medium'>{product.name}</h6>
                      <p className='text-muted-foreground line-clamp-2 text-xs'>{product.desc}</p>
                      <div className='mt-1 flex items-center gap-2'>
                        <span className='text-primary font-semibold'>{product.price}</span>
                        <span className='text-muted-foreground text-sm'>{product.original}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Restaurant restocks</h5>
            </CardHeader>
            <CardContent className='space-y-6'>
              <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
                {profile.salesMetrics.map(metric => (
                  <div key={metric.label} className='bg-primary/5 rounded-lg p-4 text-center'>
                    <div className='text-primary text-xl font-bold'>{metric.value}</div>
                    <div className='text-muted-foreground text-sm'>{metric.label}</div>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width='100%' height={240}>
                <AreaChart data={profile.chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id='ghostRevenue' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.3} />
                      <stop offset='95%' stopColor='#3b82f6' stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='4 4' stroke='hsl(var(--border))' vertical={false} />
                  <XAxis dataKey='month' tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={value => [`$${Number(value).toLocaleString()}`, '2026']} />
                  <Area type='monotone' dataKey='revenue' stroke='#3b82f6' fill='url(#ghostRevenue)' strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className='space-y-6'>
          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Contact</h5>
            </CardHeader>
            <CardContent className='space-y-4'>
              {profile.contact.map(item => {
                const Icon =
                  item.label === 'Email'
                    ? RiMailLine
                    : item.label === 'Ship-from'
                      ? RiMapPinLine
                      : item.label === 'Company'
                        ? RiBuildingLine
                        : RiUserLine

                return (
                  <div key={item.label} className='flex items-start gap-2'>
                    <Icon className='text-muted-foreground mt-0.5 size-5 shrink-0' />
                    <div>
                      <div className='font-medium'>{item.value}</div>
                      <div className='text-muted-foreground text-xs'>{item.label}</div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card className='shadow-none'>
            <CardHeader>
              <h5 className='text-foreground text-lg font-medium'>Categories</h5>
            </CardHeader>
            <CardContent>
              <div className='flex flex-wrap gap-2'>
                {profile.categories.map(label => (
                  <Badge key={label} className='bg-primary/10 text-primary border-none'>
                    {label}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default VendorDetailsView
