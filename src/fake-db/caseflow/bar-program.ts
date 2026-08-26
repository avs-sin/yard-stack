import { CASEFLOW_IDS, DEMO_IN_STOCK_QTY } from '@/fake-db/caseflow/ids'
import { CASEFLOW_SKU_DESCRIPTIONS } from '@/fake-db/caseflow/sku-descriptions'
import { CASEFLOW_SKU_IMAGES } from '@/fake-db/caseflow/sku-images'
import {
  LAVA_BRAND_NAME,
  LAVA_COMPANY_EMAIL,
  LAVA_COMPANY_NAME,
  SEVEN_GIANTS_BRAND_NAME,
  SEVEN_GIANTS_COMPANY_EMAIL,
  SEVEN_GIANTS_COMPANY_NAME
} from '@/lib/caseflow-brand'
import type { Company, Location, Sku } from '@/types/caseflow'

const DEMO_WHOLESALE_NOTE =
  'Case price is a Next Wave demo wholesale estimate for a 6-pack until LAVA / Think Distributors quote. Official SKU and UPC are from the manufacturer.'

const LAVA_COLLECTION = 'LAVA Bar Program'
const SG_COLLECTION = 'Seven Giants Agave'

function barSku(
  partial: Omit<
    Sku,
    | 'discountedCasePriceCents'
    | 'chargeTax'
    | 'image'
    | 'description'
    | 'tags'
    | 'availableQuantity'
    | 'stockStatus'
    | 'publicationStatus'
    | 'dataQualityNote'
  > &
    Partial<Sku>
): Sku {
  return {
    discountedCasePriceCents: null,
    chargeTax: false,
    image: CASEFLOW_SKU_IMAGES[partial.id] ?? null,
    description: CASEFLOW_SKU_DESCRIPTIONS[partial.id] ?? null,
    tags: [],
    availableQuantity: DEMO_IN_STOCK_QTY,
    stockStatus: 'In Stock',
    publicationStatus: 'Published',
    dataQualityNote: DEMO_WHOLESALE_NOTE,
    ...partial
  }
}

export function createBarProgramCompanies(): Company[] {
  return [
    {
      id: CASEFLOW_IDS.manufacturerLava,
      kind: 'manufacturer',
      name: LAVA_COMPANY_NAME,
      email: LAVA_COMPANY_EMAIL
    },
    {
      id: CASEFLOW_IDS.manufacturerSevenGiants,
      kind: 'manufacturer',
      name: SEVEN_GIANTS_COMPANY_NAME,
      email: SEVEN_GIANTS_COMPANY_EMAIL
    }
  ]
}

export function createBarProgramLocations(): Location[] {
  return [
    {
      id: CASEFLOW_IDS.locationLava,
      companyId: CASEFLOW_IDS.manufacturerLava,
      name: `${LAVA_COMPANY_NAME} ship-from`,
      addressLine: 'Not provided',
      city: 'Foothill Ranch',
      state: 'CA',
      postalCode: 'Not provided',
      country: 'US'
    },
    {
      id: CASEFLOW_IDS.locationSevenGiants,
      companyId: CASEFLOW_IDS.manufacturerSevenGiants,
      name: `${SEVEN_GIANTS_COMPANY_NAME} ship-from`,
      addressLine: 'Not provided',
      city: 'Not provided',
      state: 'CA',
      postalCode: 'Not provided',
      country: 'US'
    }
  ]
}

export function createBarProgramSkus(): Sku[] {
  const lavaMixer = {
    brand: LAVA_BRAND_NAME,
    manufacturerId: CASEFLOW_IDS.manufacturerLava,
    manufacturerName: LAVA_COMPANY_NAME,
    category: 'Cocktail Mixers',
    collection: LAVA_COLLECTION,
    productType: 'Craft cocktail mixer',
    packConfiguration: '6-pack',
    unitSize: '33.8 oz'
  } as const

  const lavaSyrup = {
    brand: LAVA_BRAND_NAME,
    manufacturerId: CASEFLOW_IDS.manufacturerLava,
    manufacturerName: LAVA_COMPANY_NAME,
    category: 'Cocktail Syrups',
    collection: LAVA_COLLECTION,
    productType: 'Craft cocktail syrup',
    packConfiguration: '6-pack'
  } as const

  const sevenGiants = {
    brand: SEVEN_GIANTS_BRAND_NAME,
    manufacturerId: CASEFLOW_IDS.manufacturerSevenGiants,
    manufacturerName: SEVEN_GIANTS_COMPANY_NAME,
    category: 'Non-Alcoholic Spirits',
    collection: SG_COLLECTION,
    productType: 'Non-alcoholic tequila alternative',
    packConfiguration: '6-pack',
    unitSize: '700 ml'
  } as const

  return [
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaSpicyJalapeno,
      productName: 'Spicy Jalapeño Margarita Mix',
      sku: 'LAVA-SJPM-1L',
      barcode: '862187000361',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaSkinnyMargarita,
      productName: 'Skinny Margarita Mix',
      sku: 'LAVA-SKMARG-1L',
      barcode: '862187000378',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaStrawberryMargarita,
      productName: 'Strawberry Margarita Mix',
      sku: 'LAVA-STMM-1L',
      barcode: '850016906076',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaSpicyWatermelon,
      productName: 'Spicy Watermelon Habanero Mix',
      sku: 'LAVA-SWM-1L',
      barcode: '850016906151',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaBloodyMary,
      productName: 'San Marzano Bloody Mary Mix',
      sku: 'LAVA-BMMO-1L',
      barcode: '862187000309',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaEspressoMartini,
      productName: 'Espresso Martini Mix',
      sku: 'LAVA-ESP-1L',
      barcode: '850016906656',
      casePriceCents: 5940
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaMojito,
      productName: 'Authentic Mojito Mix',
      sku: 'LAVA-MOJ-1L',
      barcode: '850016906359',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaMixer,
      id: CASEFLOW_IDS.skuLavaSweetSour,
      productName: 'Authentic Sweet & Sour Mix',
      sku: 'LAVA-SSM-1L',
      barcode: '862187000392',
      casePriceCents: 5600
    }),
    barSku({
      ...lavaSyrup,
      id: CASEFLOW_IDS.skuLavaSimpleSyrup,
      productName: 'Simple Syrup',
      sku: 'LAVA-SSRP-1',
      barcode: '850016906571',
      unitSize: '33.8 oz',
      casePriceCents: 4950
    }),
    barSku({
      ...lavaSyrup,
      id: CASEFLOW_IDS.skuLavaGrenadine,
      productName: 'Authentic Grenadine Syrup',
      sku: 'LAVA-FGRN-1',
      barcode: '850016906540',
      unitSize: '33.8 oz',
      casePriceCents: 4950
    }),
    barSku({
      ...lavaSyrup,
      id: CASEFLOW_IDS.skuLavaAgave,
      productName: 'Light Agave Nectar',
      sku: 'LAVA-AGV-1L',
      barcode: '850016906861',
      unitSize: '33.8 oz',
      casePriceCents: 6600
    }),
    barSku({
      ...lavaSyrup,
      id: CASEFLOW_IDS.skuLavaOldFashioned,
      productName: 'Aromatic Old Fashioned Mix',
      sku: 'LAVA-AOF-16',
      barcode: '850016906267',
      unitSize: '16 oz',
      casePriceCents: 6600
    }),
    barSku({
      ...sevenGiants,
      id: CASEFLOW_IDS.skuSgBlanco,
      productName: 'Blanco Style Tequila Alternative',
      sku: 'think-sevengiants-blancostylepk1',
      barcode: '5060640312418',
      casePriceCents: 10800
    }),
    barSku({
      ...sevenGiants,
      id: CASEFLOW_IDS.skuSgReposado,
      productName: 'Reposado Style Tequila Alternative',
      sku: 'think-sevengiants-reposadostylepk1',
      barcode: '5060640312425',
      casePriceCents: 10800
    }),
    barSku({
      ...sevenGiants,
      id: CASEFLOW_IDS.skuSgAnejo,
      productName: 'Añejo Style Tequila Alternative',
      sku: 'think-sevengiants-anejostylepk1',
      barcode: '5060640312432',
      casePriceCents: 10800
    })
  ]
}
