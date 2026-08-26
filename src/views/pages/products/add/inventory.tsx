'use client'

// React Imports
import { useState } from 'react'

// Third-party Imports
import { RiBox1Line, RiCalendarLine, RiGlobalLine, RiLinksLine, RiLockLine, RiTruckLine } from '@remixicon/react'
import { format } from 'date-fns'

// Component Imports
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroupItem, RadioGroup } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

const tabs = [
  { value: 'restock', label: 'Restock', icon: RiBox1Line },
  { value: 'shipping', label: 'Shipping', icon: RiTruckLine },
  { value: 'global-delivery', label: 'Global Delivery', icon: RiGlobalLine },
  { value: 'attributes', label: 'Attributes', icon: RiLinksLine },
  { value: 'advanced', label: 'Advanced', icon: RiLockLine }
]

const Inventory = () => {
  // States
  const [addToStock, setAddToStock] = useState('')
  const [shippingType, setShippingType] = useState('company')
  const [globalDel, setGlobalDel] = useState('selected')
  const [frozen, setFrozen] = useState(true)
  const [expiry, setExpiry] = useState(true)
  const [expiryDate, setExpiryDate] = useState<Date | undefined>(undefined)
  const [fragile, setFragile] = useState(false)
  const [biodegradable, setBiodegradable] = useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue='restock' orientation='vertical' className='gap-0'>
          <div className='grid w-full grid-cols-1 gap-6 md:grid-cols-[auto_1fr]'>
            <TabsList
              variant='line'
              className='border-r-border h-auto w-full flex-col items-start gap-1 rounded-none border-r bg-transparent md:w-44'
            >
              {tabs.map(tab => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className='w-full justify-start gap-2 rounded-md px-3 py-2'
                >
                  <tab.icon className='size-4 shrink-0' />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className='min-h-52 w-full'>
              <TabsContent value='restock' className='mt-0 space-y-4'>
                <h6 className='font-medium'>Options</h6>
                <div>
                  <Label htmlFor='add-to-stock' className='mb-2 block'>
                    Add to Stock
                  </Label>
                  <div className='flex w-full gap-3'>
                    <Input
                      id='add-to-stock'
                      placeholder='Quantity'
                      value={addToStock}
                      onChange={e => setAddToStock(e.target.value)}
                      className='w-full flex-1'
                    />
                    <Button type='button'>Confirm</Button>
                  </div>
                </div>
                <ul className='space-y-2 text-sm'>
                  <li className='flex gap-1'>
                    <span className='font-medium'>Product in stock now:</span> 54
                  </li>
                  <li className='flex gap-1'>
                    <span className='font-medium'>Product in transit:</span> 390
                  </li>
                  <li className='flex gap-1'>
                    <span className='font-medium'>Last time restocked:</span> 24th June, 2023
                  </li>
                  <li className='flex gap-1'>
                    <span className='font-medium'>Total stock over lifetime:</span> 2430
                  </li>
                </ul>
              </TabsContent>

              <TabsContent value='shipping' className='mt-0 space-y-4'>
                <h6 className='mb-3 font-medium'>Shipping Type</h6>
                <RadioGroup value={shippingType} onValueChange={setShippingType} className='gap-4'>
                  <Label className='flex cursor-pointer items-start gap-3 font-normal'>
                    <RadioGroupItem value='seller' className='shrink-0' />
                    <div className='flex flex-col gap-1'>
                      <p className='font-medium'>Fulfilled by Seller</p>
                      <p className='text-muted-foreground text-sm'>
                        You&apos;ll be responsible for product delivery. Any damage or delay during shipping may cost
                        you a Damage fee.
                      </p>
                    </div>
                  </Label>
                  <Label className='flex cursor-pointer items-start gap-3 font-normal'>
                    <RadioGroupItem value='company' className='shrink-0' />
                    <div className='flex flex-col gap-1'>
                      <p className='flex flex-wrap items-center gap-1 font-medium'>
                        Fulfilled by Company{' '}
                        <Badge className='h-auto rounded-md bg-amber-600/10 text-amber-600'>RECOMMENDED</Badge>
                      </p>
                      <p className='text-muted-foreground text-sm'>
                        Your product, Our responsibility. For a measly fee, we will handle the delivery process for you.
                      </p>
                    </div>
                  </Label>
                </RadioGroup>
                <p className='text-muted-foreground text-sm'>
                  See our{' '}
                  <Button variant='link' className='h-auto p-0 text-sm underline-offset-4'>
                    Delivery terms and conditions
                  </Button>{' '}
                  for details
                </p>
              </TabsContent>

              <TabsContent value='global-delivery' className='mt-0 space-y-4'>
                <h6 className='mb-3 font-medium'>Global Delivery</h6>
                <RadioGroup value={globalDel} onValueChange={setGlobalDel} className='gap-4'>
                  <Label className='flex cursor-pointer items-start gap-3 font-normal'>
                    <RadioGroupItem value='worldwide' className='shrink-0' />
                    <div className='flex flex-col gap-1'>
                      <p className='font-medium'>Worldwide delivery</p>
                      <p className='text-muted-foreground text-sm'>
                        Only available with Shipping method:{' '}
                        <Button variant='link' className='h-auto p-0 text-sm underline-offset-4'>
                          Fulfilled by Company name
                        </Button>
                      </p>
                    </div>
                  </Label>
                  <Label className='flex cursor-pointer items-start gap-3 font-normal'>
                    <RadioGroupItem value='selected' className='shrink-0' />
                    <div className='space-y-2'>
                      <p className='font-medium'>Selected Countries</p>
                      <Input placeholder='Type Country name' className='max-w-xs' />
                    </div>
                  </Label>
                  <Label className='flex cursor-pointer items-start gap-3 font-normal'>
                    <RadioGroupItem value='local' className='shrink-0' />
                    <div className='flex flex-col gap-1'>
                      <p className='font-medium'>Local delivery</p>
                      <p className='text-muted-foreground text-sm'>
                        Deliver to your country of residence:{' '}
                        <Button variant='link' className='h-auto p-0 text-sm underline-offset-4'>
                          Change profile address
                        </Button>
                      </p>
                    </div>
                  </Label>
                </RadioGroup>
              </TabsContent>

              <TabsContent value='attributes' className='mt-0 space-y-4'>
                <h6 className='mb-3 font-medium'>Attributes</h6>
                <div className='space-y-4'>
                  <div className='flex items-center gap-2'>
                    <Checkbox id='fragile' checked={fragile} onCheckedChange={v => setFragile(!!v)} />
                    <Label htmlFor='fragile'>Fragile Product</Label>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Checkbox id='biodegradable' checked={biodegradable} onCheckedChange={v => setBiodegradable(!!v)} />
                    <Label htmlFor='biodegradable'>Biodegradable</Label>
                  </div>
                  <div className='space-y-2'>
                    <div className='flex items-center gap-2'>
                      <Checkbox id='frozen' checked={frozen} onCheckedChange={v => setFrozen(!!v)} />
                      <Label htmlFor='frozen'>Frozen Product</Label>
                    </div>
                    {frozen && (
                      <Input placeholder='Max. allowed Temperature' className='sm:ml-6 sm:max-w-xs' type='number' />
                    )}
                  </div>
                  <div>
                    <div className='mb-2 flex items-center gap-2'>
                      <Checkbox id='expiry' checked={expiry} onCheckedChange={v => setExpiry(!!v)} />
                      <Label htmlFor='expiry'>Expiry Date of Product</Label>
                    </div>
                    {expiry && (
                      <Popover>
                        <PopoverTrigger
                          render={
                            <Button
                              variant='outline'
                              data-empty={!expiryDate}
                              className='data-[empty=true]:text-muted-foreground w-full justify-start font-normal sm:ml-6 sm:max-w-xs'
                            />
                          }
                        >
                          <RiCalendarLine />
                          {expiryDate ? format(expiryDate, 'PPP') : <span>Pick a date</span>}
                        </PopoverTrigger>
                        <PopoverContent className='w-auto p-0' align='start'>
                          <Calendar
                            mode='single'
                            selected={expiryDate}
                            onSelect={setExpiryDate}
                            defaultMonth={expiryDate}
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value='advanced' className='mt-0 space-y-4'>
                <h6 className='mb-3 font-medium'>Advanced</h6>
                <div className='grid gap-6 md:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label htmlFor='product-id-type'>Product ID Type</Label>
                    <Select
                      items={['ISBN', 'UPC', 'EAN', 'JAN'].map(v => ({ label: v, value: v }))}
                      value='ISBN'
                      onValueChange={() => {}}
                    >
                      <SelectTrigger id='product-id-type' className='w-full'>
                        <SelectValue placeholder='ISBN' />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {['ISBN', 'UPC', 'EAN', 'JAN'].map(v => (
                            <SelectItem key={v} value={v}>
                              {v}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='space-y-2'>
                    <Label htmlFor='product-id-val'>Product ID</Label>
                    <Input id='product-id-val' placeholder='ISBN Number' type='number' />
                  </div>
                </div>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  )
}

export default Inventory
