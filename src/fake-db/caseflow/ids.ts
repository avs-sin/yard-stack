export const CASEFLOW_IDS = {
  distributor: 'company_distributor',
  retailer: 'company_retailer',
  manufacturerGhost: 'company_ghost',
  locationRetailer: 'loc_retailer_delivery',
  locationDistributor: 'loc_distributor_warehouse',
  locationGhost: 'loc_ghost_ship_from',
  skuWelchGrape: 'sku_welch_grape',
  skuTropicalMango: 'sku_tropical_mango',
  skuOrangeCream: 'sku_orange_cream',
  skuOriginalGrape: 'sku_original_grape',
  skuStrawberryWatermelon: 'sku_strawberry_watermelon',
  skuOgColada: 'sku_og_colada',
  cart: 'cart_retailer_1',
  order: 'order_5434',
  orderNumber: '5434',
  purchaseOrder: 'po_5434_ghost',
  purchaseOrderNumber: '5434-GHOST'
} as const

/** Demo-only case quantity for in-stock SKUs so the walkthrough can place orders. Not a real inventory count. */
export const DEMO_IN_STOCK_QTY = 24
