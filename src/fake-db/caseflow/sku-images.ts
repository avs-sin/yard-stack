import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'

/** Official drinkghost.com can fronts under /images/ecommerce-products/. */
export const CASEFLOW_SKU_IMAGES: Record<string, string> = {
  [CASEFLOW_IDS.skuWelchGrape]: 'welchs-grape.webp',
  [CASEFLOW_IDS.skuTropicalMango]: 'tropical-mango.webp',
  [CASEFLOW_IDS.skuOrangeCream]: 'orange-cream.webp',
  [CASEFLOW_IDS.skuOriginalGrape]: 'original-grape-og.webp',
  [CASEFLOW_IDS.skuStrawberryWatermelon]: 'strawberry-watermelon.webp',
  [CASEFLOW_IDS.skuOgColada]: 'og-colada.webp'
}

export const CASEFLOW_SKU_IMAGE_FALLBACK = 'placeholder.svg'

/** Filename used by Product.image and `/images/ecommerce-products/${filename}`. */
export function skuImageFilename(skuId: string, image?: string | null): string {
  return image ?? CASEFLOW_SKU_IMAGES[skuId] ?? CASEFLOW_SKU_IMAGE_FALLBACK
}

export function skuImageSrc(skuId: string, image?: string | null): string {
  return `/images/ecommerce-products/${skuImageFilename(skuId, image)}`
}
