'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'

// Component Imports
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const analyticsData = [
  { date: '1 Mar', discount: 18000, expenses: 12000 },
  { date: '1 Apr', discount: 22000, expenses: 15000 },
  { date: '1 May', discount: 35000, expenses: 25000 },
  { date: '1 Jun', discount: 48000, expenses: 32000 },
  { date: '1 Jul', discount: 55000, expenses: 40000 },
  { date: '1 Aug', discount: 72000, expenses: 52000 },
  { date: '1 Sep', discount: 80000, expenses: 60000 },
  { date: '1 Oct', discount: 95000, expenses: 72000 },
  { date: '1 Nov', discount: 88000, expenses: 65000 },
  { date: '1 Dec', discount: 105000, expenses: 78000 },
  { date: '1 Jan', discount: 98000, expenses: 74000 },
  { date: '1 Feb', discount: 118000, expenses: 88000 }
]

const usageData = [
  { name: 'Discount', value: 42, color: '#2563eb' },
  { name: 'Fixed Amount', value: 25, color: '#60a5fa' },
  { name: 'Free Shipping', value: 18, color: '#93c5fd' },
  { name: 'Other', value: 15, color: '#bfdbfe' }
]

const DiscountCharts = () => {
  const [activeSegment, setActiveSegment] = useState(usageData[0])

  return (
    <div className='mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>Discount Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width='100%' height={256}>
            <AreaChart data={analyticsData} margin={{ top: 4, right: 4, left: -10, bottom: 4 }}>
              <defs>
                <linearGradient id='discountGradient' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='#f59e0b' stopOpacity={0.35} />
                  <stop offset='95%' stopColor='#f59e0b' stopOpacity={0.03} />
                </linearGradient>
                <linearGradient id='expensesGradient' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.35} />
                  <stop offset='95%' stopColor='#3b82f6' stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray='3 3' stroke='currentColor' strokeOpacity={0.08} vertical={false} />
              <XAxis dataKey='date' tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value, name) => [
                  `$${Number(value).toLocaleString()}`,
                  name === 'discount' ? 'Discount' : 'Expenses'
                ]}
              />
              <Area
                type='monotone'
                dataKey='expenses'
                stroke='#3b82f6'
                strokeWidth={2}
                fill='url(#expensesGradient)'
                dot={false}
              />
              <Area
                type='monotone'
                dataKey='discount'
                stroke='#f59e0b'
                strokeWidth={2}
                fill='url(#discountGradient)'
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Coupon Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='flex items-center justify-center gap-8 max-sm:flex-col'>
            <div className='relative flex shrink-0 items-center justify-center'>
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={usageData}
                    cx='50%'
                    cy='50%'
                    innerRadius={58}
                    outerRadius={95}
                    paddingAngle={2}
                    dataKey='value'
                    startAngle={90}
                    endAngle={-270}
                    onMouseEnter={(_, index) => setActiveSegment(usageData[index])}
                    onMouseLeave={() => setActiveSegment(usageData[0])}
                  >
                    {usageData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} stroke='none' />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className='pointer-events-none absolute flex flex-col items-center'>
                <span className='text-sm font-medium' style={{ color: activeSegment.color }}>
                  {activeSegment.name}
                </span>
                <span className='text-foreground text-2xl font-bold'>{activeSegment.value}%</span>
              </div>
            </div>
            <div className='flex flex-wrap gap-3 max-sm:items-center max-sm:justify-center sm:flex-col'>
              {usageData.map(item => (
                <div key={item.name} className='flex items-center gap-2'>
                  <span className='size-3 shrink-0 rounded-full' style={{ backgroundColor: item.color }} />
                  <span className='text-muted-foreground text-sm'>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DiscountCharts
