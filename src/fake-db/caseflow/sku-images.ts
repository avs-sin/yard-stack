import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'

/** Filename under /images/ecommerce-products/ — simple can art, not brand photography. */
export const CASEFLOW_SKU_IMAGES: Record<string, string> = {
  [CASEFLOW_IDS.skuWelchGrape]: 'welchs-grape.svg',
  [CASEFLOW_IDS.skuTropicalMango]: 'tropical-mango.svg',
  [CASEFLOW_IDS.skuOrangeCream]: 'orange-cream.svg',
  [CASEFLOW_IDS.skuOriginalGrape]: 'original-grape-og.svg',
  [CASEFLOW_IDS.skuStrawberryWatermelon]: 'strawberry-watermelon.svg',
  [CASEFLOW_IDS.skuOgColada]: 'og-colada.svg'
}

export const CASEFLOW_SKU_IMAGE_FALLBACK = 'placeholder.svg'

/** Filename used by Product.image and `/images/ecommerce-products/${filename}`. */
export function skuImageFilename(skuId: string, image?: string | null): string {
  return image ?? CASEFLOW_SKU_IMAGES[skuId] ?? CASEFLOW_SKU_IMAGE_FALLBACK
}

export function skuImageSrc(skuId: string, image?: string | null): string {
  return `/images/ecommerce-products/${skuImageFilename(skuId, image)}`
}
