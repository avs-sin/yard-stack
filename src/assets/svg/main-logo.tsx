// SVG Imports
import GhostEnergyLogo from '@/assets/svg/ghost-energy-logo'

// Util Imports
import { cn } from '@/lib/utils'

// Config Imports
import themeConfig from '@/configs/theme-config'

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <GhostEnergyLogo className='size-8.5' />
      <span className='text-xl font-bold'>{themeConfig.templateName}</span>
    </div>
  )
}

export default Logo
