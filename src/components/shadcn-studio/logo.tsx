import NextWaveBevLogo from '@/assets/svg/next-wave-bev-logo'

import { cn } from '@/lib/utils'

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <NextWaveBevLogo className='size-8.5' />
      <span className='text-xl font-bold'>Next Wave Bev</span>
    </div>
  )
}

export default Logo
