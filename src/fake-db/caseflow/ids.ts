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
  purchaseOrderNumber: '5434-GHOST',
  order5435: 'order_5435',
  orderNumber5435: '5435',
  purchaseOrder5435: 'po_5435_ghost',
  purchaseOrderNumber5435: '5435-GHOST',
  order5436: 'order_5436',
  orderNumber5436: '5436',
  purchaseOrder5436: 'po_5436_ghost',
  purchaseOrderNumber5436: '5436-GHOST'
} as const

/** Demo-only case quantity for in-stock SKUs so the walkthrough can place orders. Not a real inventory count. */
export const DEMO_IN_STOCK_QTY = 24
