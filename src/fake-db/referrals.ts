import { DISTRIBUTOR_COMPANY_EMAIL, MANUFACTURER_COMPANY_EMAIL, VENDOR_COMPANY_EMAIL } from '@/lib/caseflow-brand'
import type { Referral } from '@/types/referral'

export const referrals: Referral[] = [
  {
    id: 1,
    user: 'Tuscan Cove',
    avatar: null,
    email: VENDOR_COMPANY_EMAIL,
    referred_id: '#GHOST-TC',
    status: 'Active',
    value: '$554.40',
    earning: '$0'
  },
  {
    id: 2,
    user: 'Next Wave Beverage',
    avatar: null,
    email: DISTRIBUTOR_COMPANY_EMAIL,
    referred_id: '#GHOST-NW',
    status: 'Active',
    value: '$554.40',
    earning: '$0'
  },
  {
    id: 3,
    user: 'Ghost Energy',
    avatar: null,
    email: MANUFACTURER_COMPANY_EMAIL,
    referred_id: '#GHOST-GE',
    status: 'Pending',
    value: '$0',
    earning: '$0'
  }
]
