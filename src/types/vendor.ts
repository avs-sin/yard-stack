export type VendorStatus = 'Active' | 'Pending' | 'Inactive' | 'Suspended'

export type Vendor = {
  id: number
  vendor_name: string
  vendor_category: string
  email: string
  phone: string
  location: string
  products: string
  rating: string
  status: VendorStatus
  join_date: string
  total_sales: string
  logo_id: number
}
