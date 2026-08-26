// Server Action Imports
import { getReviews } from '@/app/server/actions'

// Component Imports
import ContentCard from '@/components/layout/content-card'
import ReviewsView from '@/views/pages/settings/reviews'

const ReviewsPage = async () => {
  const reviews = await getReviews()

  return (
    <ContentCard>
      <ReviewsView reviews={reviews} />
    </ContentCard>
  )
}

export default ReviewsPage
