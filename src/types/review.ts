export type ReviewStatus = 'Published' | 'Pending'

export type Review = {
  id: number
  product_name: string
  product_description: string
  product_image: string
  reviewer_name: string
  reviewer_email: string
  reviewer_avatar: string | null
  rating: number
  date: string
  status: ReviewStatus
}
