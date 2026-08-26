export type ReferralStatus = 'Active' | 'Pending' | 'Inactive'

export type Referral = {
  id: number
  user: string
  avatar: string | null
  email: string
  referred_id: string
  status: ReferralStatus
  value: string
  earning: string
}
