import type { CaseflowRole } from '@/types/caseflow'

export const VENDOR_COMPANY_NAME = 'Tuscan Cove'
export const VENDOR_COMPANY_EMAIL = 'orders@tuscancove.local'
export const DISTRIBUTOR_COMPANY_NAME = 'Next Wave Beverage'
export const DISTRIBUTOR_COMPANY_EMAIL = 'orders@nextwave.local'
export const MANUFACTURER_COMPANY_NAME = 'Ghost Energy'
export const MANUFACTURER_COMPANY_EMAIL = 'supply@ghostenergy.local'
export const LAVA_COMPANY_NAME = 'LAVA Craft Cocktail Co.'
export const LAVA_COMPANY_EMAIL = 'supply@drinklava.local'
export const LAVA_BRAND_NAME = 'LAVA'
export const SEVEN_GIANTS_COMPANY_NAME = 'Seven Giants'
export const SEVEN_GIANTS_COMPANY_EMAIL = 'supply@sevengiants.local'
export const SEVEN_GIANTS_BRAND_NAME = 'Seven Giants'

export function getPortalBrandName(role: CaseflowRole | null | undefined, fallback: string) {
  if (role === 'distributor') return 'Next Wave Bev'
  if (role === 'manufacturer') return MANUFACTURER_COMPANY_NAME
  if (role === 'vendor') return VENDOR_COMPANY_NAME
  if (role === 'store') return 'Next Wave Store'

  return fallback
}

export function getStoreSettingsDefaults(role: CaseflowRole | null | undefined) {
  if (role === 'manufacturer') {
    return {
      storeName: MANUFACTURER_COMPANY_NAME,
      phone: 'Not provided',
      contactEmail: MANUFACTURER_COMPANY_EMAIL,
      senderEmail: MANUFACTURER_COMPANY_EMAIL,
      legalName: MANUFACTURER_COMPANY_NAME,
      address: 'Not provided',
      city: 'Not provided',
      state: 'CA',
      pinCode: 'Not provided',
      timezone: 'GMT-08',
      orderSuffix: '-GHOST'
    }
  }

  if (role === 'vendor') {
    return {
      storeName: VENDOR_COMPANY_NAME,
      phone: 'Not provided',
      contactEmail: VENDOR_COMPANY_EMAIL,
      senderEmail: VENDOR_COMPANY_EMAIL,
      legalName: VENDOR_COMPANY_NAME,
      address: '100 Market Street',
      city: 'Oakland',
      state: 'CA',
      pinCode: '94607',
      timezone: 'GMT-08',
      orderSuffix: ''
    }
  }

  return {
    storeName: DISTRIBUTOR_COMPANY_NAME,
    phone: 'Not provided',
    contactEmail: DISTRIBUTOR_COMPANY_EMAIL,
    senderEmail: DISTRIBUTOR_COMPANY_EMAIL,
    legalName: DISTRIBUTOR_COMPANY_NAME,
    address: '800 Warehouse Way',
    city: 'Union City',
    state: 'CA',
    pinCode: '94587',
    timezone: 'GMT-08',
    orderSuffix: ''
  }
}

export function getLocationSettingsDefaults(role: CaseflowRole | null | undefined) {
  if (role === 'manufacturer') {
    return {
      name: `${MANUFACTURER_COMPANY_NAME} ship-from`,
      address: 'Not provided',
      city: 'Not provided',
      state: 'CA',
      pinCode: 'Not provided'
    }
  }

  if (role === 'vendor') {
    return {
      name: `${VENDOR_COMPANY_NAME} delivery`,
      address: '100 Market Street',
      city: 'Oakland',
      state: 'CA',
      pinCode: '94607'
    }
  }

  return {
    name: `${DISTRIBUTOR_COMPANY_NAME} warehouse`,
    address: '800 Warehouse Way',
    city: 'Union City',
    state: 'CA',
    pinCode: '94587'
  }
}

export function getPortalInitials(role: CaseflowRole | null | undefined, fallback = 'NW') {
  if (role === 'distributor') return 'NW'
  if (role === 'manufacturer') return 'GE'
  if (role === 'vendor') return 'TC'
  if (role === 'store') return 'NW'

  return fallback
}

export function getPortalHandle(role: CaseflowRole | null | undefined) {
  if (role === 'distributor') return '@nextwave'
  if (role === 'manufacturer') return '@ghost'
  if (role === 'vendor') return '@tuscancove'
  if (role === 'store') return '@nextwave'

  return '@nextwave'
}

export function getPortalRoleLabel(role: CaseflowRole | null | undefined) {
  if (role === 'distributor') return 'Distributor'
  if (role === 'manufacturer') return 'Manufacturer'
  if (role === 'vendor') return 'Vendor'
  if (role === 'store') return 'Store'

  return 'Business'
}
