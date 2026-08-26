import { cn } from '@/shopix/lib/utils'

type StoreBrandMarkProps = {
  className?: string
}

export const StoreBrandMark = ({ className }: StoreBrandMarkProps) => {
  return (
    <img
      src='/images/next-wave-mark.png?v=3'
      alt=''
      width={36}
      height={36}
      className={cn('size-9 shrink-0 object-contain', className)}
    />
  )
}

type StoreBrandLockupProps = {
  className?: string
  wordmarkClassName?: string
}

const StoreBrandLockup = ({ className, wordmarkClassName }: StoreBrandLockupProps) => {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <StoreBrandMark />
      <span
        aria-hidden='true'
        className={cn('text-[1.35rem] leading-none font-semibold tracking-[-0.03em]', wordmarkClassName)}
      >
        Next Wave
      </span>
    </span>
  )
}

export default StoreBrandLockup
