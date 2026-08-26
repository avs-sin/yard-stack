import { CASEFLOW_IDS } from '@/fake-db/caseflow/ids'

/** Official drinkghost.com can fronts under /images/ecommerce-products/. */
export const CASEFLOW_SKU_IMAGES: Record<string, string> = {
  [CASEFLOW_IDS.skuWelchGrape]: 'welchs-grape.webp',
  [CASEFLOW_IDS.skuTropicalMango]: 'tropical-mango.webp',
  [CASEFLOW_IDS.skuOrangeCream]: 'orange-cream.webp',
  [CASEFLOW_IDS.skuOriginalGrape]: 'original-grape-og.webp',
  [CASEFLOW_IDS.skuStrawberryWatermelon]: 'strawberry-watermelon.webp',
  [CASEFLOW_IDS.skuOgColada]: 'og-colada.webp',
  [CASEFLOW_IDS.skuLavaSpicyJalapeno]: 'lava-spicy-jalapeno-margarita.webp',
  [CASEFLOW_IDS.skuLavaSkinnyMargarita]: 'lava-skinny-margarita.webp',
  [CASEFLOW_IDS.skuLavaStrawberryMargarita]: 'lava-strawberry-margarita.webp',
  [CASEFLOW_IDS.skuLavaSpicyWatermelon]: 'lava-spicy-watermelon-margarita.webp',
  [CASEFLOW_IDS.skuLavaBloodyMary]: 'lava-bloody-mary.webp',
  [CASEFLOW_IDS.skuLavaEspressoMartini]: 'lava-espresso-martini.webp',
  [CASEFLOW_IDS.skuLavaMojito]: 'lava-mojito.webp',
  [CASEFLOW_IDS.skuLavaSweetSour]: 'lava-sweet-sour.webp',
  [CASEFLOW_IDS.skuLavaSimpleSyrup]: 'lava-simple-syrup.webp',
  [CASEFLOW_IDS.skuLavaGrenadine]: 'lava-grenadine.webp',
  [CASEFLOW_IDS.skuLavaAgave]: 'lava-agave-nectar.webp',
  [CASEFLOW_IDS.skuLavaOldFashioned]: 'lava-old-fashioned.webp',
  [CASEFLOW_IDS.skuSgBlanco]: 'seven-giants-blanco.webp',
  [CASEFLOW_IDS.skuSgReposado]: 'seven-giants-reposado.webp',
  [CASEFLOW_IDS.skuSgAnejo]: 'seven-giants-anejo.webp'
}

export const CASEFLOW_SKU_IMAGE_FALLBACK = 'placeholder.svg'

/** Extra conventional studio heroes used on /store alongside the official pack shot. */
export const CASEFLOW_SKU_STUDIO_IMAGES: Partial<Record<string, string>> = {
  [CASEFLOW_IDS.skuLavaEspressoMartini]: 'lava-espresso-martini-studio.webp'
}

/** Wholesale case/tray shots used on /store when a SKU has one. Official cans stay in CASEFLOW_SKU_IMAGES. */
export const CASEFLOW_SKU_CASE_IMAGES: Partial<Record<string, string>> = {
  [CASEFLOW_IDS.skuTropicalMango]: 'tropical-mango-case.webp',
  [CASEFLOW_IDS.skuOriginalGrape]: 'original-grape-og-case.webp',
  [CASEFLOW_IDS.skuOrangeCream]: 'orange-cream-case.webp',
  [CASEFLOW_IDS.skuWelchGrape]: 'welchs-grape-case.webp',
  [CASEFLOW_IDS.skuOgColada]: 'og-colada-case.webp',
  [CASEFLOW_IDS.skuStrawberryWatermelon]: 'strawberry-watermelon-case.webp'
}

/** Filename used by Product.image and `/images/ecommerce-products/${filename}`. */
export function skuImageFilename(skuId: string, image?: string | null): string {
  return image ?? CASEFLOW_SKU_IMAGES[skuId] ?? CASEFLOW_SKU_IMAGE_FALLBACK
}

export function skuImageSrc(skuId: string, image?: string | null): string {
  return `/images/ecommerce-products/${skuImageFilename(skuId, image)}`
}

export function skuCaseImageSrc(skuId: string): string | undefined {
  const filename = CASEFLOW_SKU_CASE_IMAGES[skuId]

  return filename ? `/images/ecommerce-products/${filename}` : undefined
}

export function skuStudioImageSrc(skuId: string): string | undefined {
  const filename = CASEFLOW_SKU_STUDIO_IMAGES[skuId]

  return filename ? `/images/ecommerce-products/${filename}` : undefined
}
