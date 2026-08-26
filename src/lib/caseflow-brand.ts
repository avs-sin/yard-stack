import type { CaseflowRole } from '@/types/caseflow'

export const VENDOR_COMPANY_NAME = 'Tuscan Cove'
export const VENDOR_COMPANY_EMAIL = 'orders@tuscancove.local'
export const DISTRIBUTOR_COMPANY_NAME = 'Next Wave Beverage'
export const DISTRIBUTOR_COMPANY_EMAIL = 'orders@nextwave.local'

export function getPortalBrandName(role: CaseflowRole | null | undefined, fallback: string) {
  if (role === 'distributor') return 'Next Wave Bev'
  if (role === 'manufacturer') return 'Ghost Energy'
  if (role === 'vendor') return VENDOR_COMPANY_NAME

  return fallback
}

export function getPortalInitials(role: CaseflowRole | null | undefined, fallback = 'NW') {
  if (role === 'distributor') return 'NW'
  if (role === 'manufacturer') return 'GE'
  if (role === 'vendor') return 'TC'

  return fallback
}

export function getPortalHandle(role: CaseflowRole | null | undefined) {
  if (role === 'distributor') return '@nextwave'
  if (role === 'manufacturer') return '@ghost'
  if (role === 'vendor') return '@tuscancove'

  return '@nextwave'
}

export function getPortalRoleLabel(role: CaseflowRole | null | undefined) {
  if (role === 'distributor') return 'Distributor'
  if (role === 'manufacturer') return 'Manufacturer'
  if (role === 'vendor') return 'Vendor'

  return 'Business'
}
