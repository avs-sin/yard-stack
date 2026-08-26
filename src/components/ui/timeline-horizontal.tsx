'use client'

import * as React from 'react'

import { cva, type VariantProps } from 'class-variance-authority'

import { RiCheckLine, RiCircleLine, RiCloseLine } from '@remixicon/react'

import { cn } from '@/lib/utils'

// ─── Context ──────────────────────────────────────────────────────────────────

interface TimelineHorizontalContextValue {
  activeIndex: number
  setActiveIndex: (index: number) => void
  itemDurations: number[]
  autoPlay: boolean
  animated: boolean
}

const TimelineHorizontalContext = React.createContext<TimelineHorizontalContextValue>({
  activeIndex: 0,
  setActiveIndex: () => {},
  itemDurations: [],
  autoPlay: false,
  animated: false
})

// ─── TimelineHorizontal ────────────────────────────────────────────────────────

interface TimelineHorizontalProps extends React.HTMLAttributes<HTMLUListElement> {
  defaultActiveIndex?: number
  itemDurations?: number[]
  autoPlay?: boolean
  animated?: boolean
  onActiveIndexChange?: (index: number) => void
}

const TimelineHorizontal = React.forwardRef<HTMLUListElement, TimelineHorizontalProps>(
  (
    {
      children,
      className,
      defaultActiveIndex = 0,
      itemDurations = [],
      autoPlay = false,
      animated = false,
      onActiveIndexChange,
      ...props
    },
    ref
  ) => {
    const [activeIndex, setActiveIndex] = React.useState(defaultActiveIndex)
    const childrenArray = React.Children.toArray(children)
    const totalItems = childrenArray.length

    React.useEffect(() => {
      if (!autoPlay || totalItems === 0) return
      const duration = itemDurations[activeIndex] ?? 2500

      const timer = setTimeout(() => {
        const next = (activeIndex + 1) % totalItems

        setActiveIndex(next)
        onActiveIndexChange?.(next)
      }, duration)

      return () => clearTimeout(timer)
    }, [activeIndex, autoPlay, totalItems, itemDurations, onActiveIndexChange])

    const handleSetActiveIndex = React.useCallback(
      (index: number) => {
        setActiveIndex(index)
        onActiveIndexChange?.(index)
      },
      [onActiveIndexChange]
    )

    return (
      <TimelineHorizontalContext.Provider
        value={{ activeIndex, setActiveIndex: handleSetActiveIndex, itemDurations, autoPlay, animated }}
      >
        <ul className={cn('flex flex-col items-center sm:flex-row sm:items-start', className)} ref={ref} {...props}>
          {childrenArray.map((child, index) =>
            React.isValidElement(child)
              ? React.cloneElement(child as React.ReactElement<Record<string, unknown>>, {
                  key: index,
                  'data-index': String(index)
                })
              : child
          )}
        </ul>
      </TimelineHorizontalContext.Provider>
    )
  }
)

TimelineHorizontal.displayName = 'TimelineHorizontal'

// ─── TimelineItemHorizontal ────────────────────────────────────────────────────

const TimelineItemHorizontal = React.forwardRef<HTMLLIElement, React.HTMLAttributes<HTMLLIElement>>(
  ({ className, ...props }, ref) => (
    <li
      className={cn('flex flex-row items-center max-sm:w-full sm:flex-col sm:items-start', className)}
      ref={ref}
      {...props}
    />
  )
)

TimelineItemHorizontal.displayName = 'TimelineItemHorizontal'

// ─── TimelineDotHorizontal ─────────────────────────────────────────────────────

const timelineDotHorizontalVariants = cva(
  'flex shrink-0 items-center justify-center rounded-full border border-current',
  {
    variants: {
      status: {
        default: 'size-4 [&>*]:hidden',
        current: 'size-4',
        done: 'bg-primary border-primary size-4 [&>*:not(:nth-child(2))]:hidden',
        error: 'border-destructive bg-destructive size-4 [&>*:not(:nth-child(3))]:hidden',
        custom: 'border-none [&>*:not(:nth-child(4))]:hidden [&>*:nth-child(4)]:block'
      }
    },
    defaultVariants: { status: 'default' }
  }
)

type TimelineDotHorizontalProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof timelineDotHorizontalVariants> &
  (
    | { status?: 'custom'; children: React.ReactNode }
    | { status?: Exclude<VariantProps<typeof timelineDotHorizontalVariants>['status'], 'custom'>; children?: never }
  )

const TimelineDotHorizontal = React.forwardRef<HTMLDivElement, TimelineDotHorizontalProps>(
  ({ className, status, children, ...props }, ref) => {
    const context = React.useContext(TimelineHorizontalContext)
    const dotRef = React.useRef<HTMLDivElement>(null)

    React.useImperativeHandle(ref, () => dotRef.current!)

    React.useEffect(() => {
      if (!dotRef.current) return
      const itemEl = dotRef.current.closest('[data-index]')

      if (!itemEl) return
      const idx = parseInt(itemEl.getAttribute('data-index') ?? '0', 10)

      dotRef.current.setAttribute('data-active', String(context.activeIndex >= idx))
    }, [context.activeIndex])

    return (
      <div role='status' className={cn(timelineDotHorizontalVariants({ status }), className)} ref={dotRef} {...props}>
        <RiCircleLine className='size-2.5' />
        <RiCheckLine className='text-primary-foreground size-3' />
        <RiCloseLine className='text-destructive-foreground size-3' />
        {children}
      </div>
    )
  }
)

TimelineDotHorizontal.displayName = 'TimelineDotHorizontal'

// ─── TimelineLineHorizontal ────────────────────────────────────────────────────

interface TimelineLineHorizontalProps extends React.HTMLAttributes<HTMLDivElement> {
  done?: boolean
}

const TimelineLineHorizontal = React.forwardRef<HTMLDivElement, TimelineLineHorizontalProps>(
  ({ className, done = false, ...props }, ref) => {
    const context = React.useContext(TimelineHorizontalContext)
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [progress, setProgress] = React.useState(done ? 100 : 0)
    const [itemIndex, setItemIndex] = React.useState(-1)

    React.useEffect(() => {
      if (!containerRef.current) return
      const itemEl = containerRef.current.closest('[data-index]')

      if (!itemEl) return
      setItemIndex(parseInt(itemEl.getAttribute('data-index') ?? '0', 10))
    }, [])

    const isActive = itemIndex >= 0 && context.activeIndex === itemIndex
    const isPast = itemIndex >= 0 && context.activeIndex > itemIndex

    React.useEffect(() => {
      if (!context.animated || !context.autoPlay) {
        setProgress(done || isPast ? 100 : 0)

        return
      }

      if (isPast) {
        setProgress(100)

        return
      }

      if (!isActive) {
        setProgress(0)

        return
      }

      const duration = context.itemDurations[itemIndex] ?? 3000
      const startTime = Date.now()
      let frame: number

      const animate = () => {
        const p = Math.min(((Date.now() - startTime) / duration) * 100, 100)

        setProgress(p)
        if (p < 100) frame = requestAnimationFrame(animate)
      }

      frame = requestAnimationFrame(animate)

      return () => cancelAnimationFrame(frame)
    }, [isActive, isPast, itemIndex, context, done])

    return (
      <div
        ref={node => {
          containerRef.current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        role='separator'
        aria-orientation='horizontal'
        className={cn(
          'bg-muted relative overflow-hidden rounded-full',
          'min-h-8 w-0.5 sm:h-0.5 sm:min-h-0 sm:w-full sm:min-w-12 sm:flex-1',
          className
        )}
        {...props}
      >
        {/* Mobile: vertical fill */}
        <div
          className='bg-primary absolute top-0 left-0 w-full rounded-full sm:hidden'
          style={{ height: `${progress}%` }}
        />
        {/* Desktop: horizontal fill */}
        <div
          className='bg-primary absolute top-0 left-0 hidden h-full rounded-full sm:block'
          style={{ width: `${progress}%` }}
        />
      </div>
    )
  }
)

TimelineLineHorizontal.displayName = 'TimelineLineHorizontal'

// ─── TimelineContentHorizontal ─────────────────────────────────────────────────

const TimelineContentHorizontal = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div className={cn('ml-4 text-left sm:mt-3 sm:ml-0', className)} ref={ref} {...props} />
  )
)

TimelineContentHorizontal.displayName = 'TimelineContentHorizontal'

// ─── TimelineHeadingHorizontal ─────────────────────────────────────────────────

const timelineHeadingHorizontalVariants = cva('text-sm font-medium text-wrap', {
  variants: {
    variant: {
      primary: 'text-foreground',
      secondary: 'text-muted-foreground'
    }
  },
  defaultVariants: { variant: 'primary' }
})

interface TimelineHeadingHorizontalProps
  extends React.HTMLAttributes<HTMLParagraphElement>, VariantProps<typeof timelineHeadingHorizontalVariants> {}

const TimelineHeadingHorizontal = React.forwardRef<HTMLParagraphElement, TimelineHeadingHorizontalProps>(
  ({ className, variant, ...props }, ref) => (
    <p
      role='heading'
      aria-level={variant === 'primary' ? 2 : 3}
      className={cn(timelineHeadingHorizontalVariants({ variant }), className)}
      ref={ref}
      {...props}
    />
  )
)

TimelineHeadingHorizontal.displayName = 'TimelineHeadingHorizontal'

export {
  TimelineHorizontal,
  TimelineItemHorizontal,
  TimelineDotHorizontal,
  TimelineLineHorizontal,
  TimelineContentHorizontal,
  TimelineHeadingHorizontal
}
