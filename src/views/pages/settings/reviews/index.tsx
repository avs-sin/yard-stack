'use client'

// Third-party Imports
import { RiStarLine } from '@remixicon/react'

import { Bar, BarChart, Cell, XAxis } from 'recharts'

// Type Imports
import type { Review } from '@/types/review'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { type ChartConfig, ChartContainer } from '@/components/ui/chart'

import ReviewTable from './table/review-table'

const starBars = [
  { label: '5 Star', value: 100, count: 124 },
  { label: '4 Star', value: 75, count: 40 },
  { label: '3 Star', value: 50, count: 12 },
  { label: '2 Star', value: 25, count: 7 },
  { label: '1 Star', value: 10, count: 2 }
]

// ─── Review statistics chart ───────────────────────────────────────────────────
const POSITIVE_PCT = 87

const reviewChartData = [
  { day: 'M', value: 3 },
  { day: 'T', value: 5 },
  { day: 'W', value: 4 },
  { day: 'T2', value: 7 },
  { day: 'F', value: 11 },
  { day: 'S', value: 5 },
  { day: 'S2', value: 3 }
]

const reviewChartConfig = { value: { label: 'Reviews' } } satisfies ChartConfig

// Props
type Props = {
  reviews: Review[]
}

const ReviewsView = ({ reviews }: Props) => {
  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <Card className='shadow-none'>
          <CardContent>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              <div className='border-border flex flex-col gap-3 max-sm:border-b max-sm:pb-6 sm:border-r sm:pr-6'>
                <div className='flex items-center gap-2'>
                  <h3 className='text-primary text-3xl font-medium'>4.89</h3>
                  <RiStarLine className='text-primary fill-primary size-7' />
                </div>
                <p className='font-medium'>Total 187 reviews</p>
                <p className='text-muted-foreground text-sm'>All reviews are from genuine customers</p>
                <Badge className='bg-primary/10 text-primary w-fit border-none'>+5 This week</Badge>
              </div>
              <div className='flex flex-col gap-3'>
                {starBars.map(bar => (
                  <div key={bar.label} className='flex items-center gap-2'>
                    <p className='text-muted-foreground w-10 shrink-0 text-sm'>{bar.label}</p>
                    <Progress value={bar.value} className='flex-1 **:data-[slot=progress-track]:h-2' />
                    <span className='text-muted-foreground w-6 shrink-0 text-right text-xs'>{bar.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className='justify-center shadow-none'>
          <CardContent>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              <div className='flex flex-col justify-between gap-3'>
                <div>
                  <h5 className='text-lg font-medium'>Review statistics</h5>
                  <div className='mt-2 flex flex-wrap items-center gap-2'>
                    <span className='text-sm'>12 New reviews</span>
                    <Badge className='bg-primary/10 text-primary border-none'>+8.4%</Badge>
                  </div>
                </div>
                <div>
                  <p className='text-sm'>
                    <span className='text-primary font-semibold'>{POSITIVE_PCT}%</span> Positive reviews
                  </p>
                  <p className='text-muted-foreground mt-1 text-sm font-medium'>Weekly Report</p>
                </div>
              </div>
              <div className='flex justify-center sm:items-end sm:justify-end'>
                <ChartContainer config={reviewChartConfig} className='min-h-30 w-80 sm:w-60'>
                  <BarChart data={reviewChartData} barSize={10} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                    <XAxis
                      dataKey='day'
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 10 }}
                      tickFormatter={v => (v === 'T2' ? 'T' : v === 'S2' ? 'S' : v)}
                    />
                    <Bar dataKey='value' radius={[6, 6, 6, 6]}>
                      {reviewChartData.map((entry, i) => (
                        <Cell
                          key={i}
                          fill={entry.day === 'F' ? 'var(--primary)' : 'var(--primary)'}
                          fillOpacity={entry.day === 'F' ? 1 : 0.2}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ReviewTable data={reviews} />
    </div>
  )
}

export default ReviewsView
