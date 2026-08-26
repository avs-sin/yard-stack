// React Imports
import type { SVGAttributes } from 'react'

// SVG Imports
import GhostEnergyLogo from '@/assets/svg/ghost-energy-logo'
import LogoSvg from '@/assets/svg/logo'
import NextWaveBevLogo from '@/assets/svg/next-wave-bev-logo'
import TuscanCoveLogo from '@/assets/svg/tuscan-cove-logo'

// Type Imports
import type { CaseflowRole } from '@/types/caseflow'

type Props = Omit<SVGAttributes<SVGElement>, 'role'> & {
  role?: CaseflowRole | null
}

const PortalLogo = ({ role, ...props }: Props) => {
  if (role === 'manufacturer') return <GhostEnergyLogo {...props} />
  if (role === 'distributor') return <NextWaveBevLogo {...props} />
  if (role === 'vendor') return <TuscanCoveLogo {...props} />

  return <LogoSvg {...props} />
}

export default PortalLogo
