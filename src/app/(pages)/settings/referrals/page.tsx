// Server Action Imports
import { getReferrals } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import ReferralsView from '@/views/pages/settings/referrals'

const ReferralsPage = async () => {
  const referrals = await getReferrals()

  return (
    <ContentCard>
      <ReferralsView referrals={referrals} />
    </ContentCard>
  )
}

export default ReferralsPage
