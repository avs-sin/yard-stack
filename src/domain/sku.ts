import type { Sku, SkuPublicationStatus, SkuStockStatus } from '@/types/caseflow'

export function isVisibleInVendorCatalog(sku: Sku): boolean {
  return sku.publicationStatus === 'Published'
}

export function isVisibleInStorefront(sku: Sku): boolean {
  return sku.publicationStatus !== 'Inactive'
}

export function storefrontSkus(skus: Sku[]): Sku[] {
  return skus.filter(isVisibleInStorefront)
}

export function isOrderable(sku: Sku): boolean {
  return sku.publicationStatus === 'Published' && sku.stockStatus === 'In Stock'
}

export function vendorCatalogSkus(skus: Sku[]): Sku[] {
  return skus.filter(isVisibleInVendorCatalog)
}

export function manufacturerSkus(skus: Sku[], manufacturerId: string): Sku[] {
  return skus.filter(sku => sku.manufacturerId === manufacturerId)
}

export function displayQuantity(quantity: number | null): string {
  return quantity === null ? 'Not provided' : String(quantity)
}

export function displayOptional(value: string | null): string {
  return value ?? 'Not provided'
}

export function matchesSkuFilters(
  sku: Sku,
  filters: {
    search?: string
    category?: string
    stockStatus?: SkuStockStatus | 'all'
    publicationStatus?: SkuPublicationStatus | 'all'
  }
): boolean {
  const search = filters.search?.trim().toLowerCase()

  if (search) {
    const haystack = [sku.productName, sku.sku, sku.brand, sku.manufacturerName, sku.packConfiguration]
      .join(' ')
      .toLowerCase()

    if (!haystack.includes(search)) return false
  }

  if (filters.category && filters.category !== 'all' && sku.category !== filters.category) {
    return false
  }

  if (filters.stockStatus && filters.stockStatus !== 'all' && sku.stockStatus !== filters.stockStatus) {
    return false
  }

  if (
    filters.publicationStatus &&
    filters.publicationStatus !== 'all' &&
    sku.publicationStatus !== filters.publicationStatus
  ) {
    return false
  }

  return true
}
