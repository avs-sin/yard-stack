import { v } from 'convex/values'

import { mutation, query } from './_generated/server'

const role = v.union(v.literal('distributor'), v.literal('vendor'), v.literal('manufacturer'), v.literal('store'))

const cartLine = v.object({
  skuId: v.string(),
  caseQuantity: v.number()
})

const orderLine = v.object({
  skuId: v.string(),
  sku: v.string(),
  productName: v.string(),
  packConfiguration: v.string(),
  unitSize: v.string(),
  casePriceCents: v.number(),
  caseQuantity: v.number(),
  lineTotalCents: v.number(),
  manufacturerId: v.string(),
  manufacturerName: v.string()
})

const shippingStatus = v.union(
  v.literal('Pending'),
  v.literal('Dispatched'),
  v.literal('Out for Delivery'),
  v.literal('Delivered'),
  v.literal('Cancelled')
)

const paymentStatus = v.union(v.literal('Pending'), v.literal('Paid'), v.literal('Failed'), v.literal('Cancelled'))

const vendorOrder = v.object({
  id: v.string(),
  orderNumber: v.string(),
  retailerId: v.string(),
  retailerName: v.string(),
  retailerEmail: v.string(),
  deliveryLocationId: v.string(),
  createdAt: v.string(),
  paymentStatus,
  shippingStatus,
  paymentMethod: v.string(),
  subtotalCents: v.number(),
  shippingCents: v.number(),
  taxCents: v.number(),
  totalCents: v.number(),
  lines: v.array(orderLine),
  purchaseOrderIds: v.array(v.string())
})

const purchaseOrder = v.object({
  id: v.string(),
  poNumber: v.string(),
  vendorOrderId: v.string(),
  vendorOrderNumber: v.string(),
  manufacturerId: v.string(),
  manufacturerName: v.string(),
  deliveryLocationId: v.string(),
  createdAt: v.string(),
  shippingStatus,
  manufacturerTotalCents: v.union(v.number(), v.null()),
  lines: v.array(orderLine)
})

const trackingEvent = v.object({
  id: v.string(),
  vendorOrderId: v.string(),
  purchaseOrderId: v.union(v.string(), v.null()),
  status: v.union(v.literal('Placed'), shippingStatus),
  label: v.string(),
  at: v.string(),
  sample: v.literal(true)
})

export const hasSeed = query({
  args: {},
  handler: async ctx => {
    const seeded = await ctx.db
      .query('meta')
      .withIndex('by_key', q => q.eq('key', 'seeded'))
      .unique()

    return seeded?.value === 'true'
  }
})

export const getSession = query({
  args: {},
  handler: async ctx => {
    return (await ctx.db.query('session').first()) ?? null
  }
})

export const getSnapshot = query({
  args: {},
  handler: async ctx => {
    const [companies, locations, skus, carts, orders, purchaseOrders, tracking, checkout] = await Promise.all([
      ctx.db.query('companies').collect(),
      ctx.db.query('locations').collect(),
      ctx.db.query('skus').collect(),
      ctx.db.query('carts').collect(),
      ctx.db.query('orders').collect(),
      ctx.db.query('purchaseOrders').collect(),
      ctx.db.query('tracking').collect(),
      ctx.db.query('checkout').first()
    ])

    const cart = carts[0]

    return {
      companies: companies.map(({ legacyId, kind, name, email }) => ({ id: legacyId, kind, name, email })),
      locations: locations.map(({ legacyId, companyId, name, addressLine, city, state, postalCode, country }) => ({
        id: legacyId,
        companyId,
        name,
        addressLine,
        city,
        state,
        postalCode,
        country
      })),
      skus: skus.map(sku => ({
        id: sku.legacyId,
        productName: sku.productName,
        sku: sku.sku,
        barcode: sku.barcode,
        description: sku.description,
        brand: sku.brand,
        productType: sku.productType,
        manufacturerId: sku.manufacturerId,
        manufacturerName: sku.manufacturerName,
        category: sku.category,
        collection: sku.collection,
        packConfiguration: sku.packConfiguration,
        unitSize: sku.unitSize,
        casePriceCents: sku.casePriceCents,
        discountedCasePriceCents: sku.discountedCasePriceCents,
        chargeTax: sku.chargeTax,
        availableQuantity: sku.availableQuantity,
        stockStatus: sku.stockStatus,
        publicationStatus: sku.publicationStatus,
        image: sku.image,
        tags: sku.tags,
        dataQualityNote: sku.dataQualityNote
      })),
      cart: cart
        ? { id: cart.legacyId, retailerId: cart.retailerId, lines: cart.lines }
        : { id: 'cart_retailer_1', retailerId: 'company_retailer', lines: [] },
      orders: orders.map(order => ({
        id: order.legacyId,
        orderNumber: order.orderNumber,
        retailerId: order.retailerId,
        retailerName: order.retailerName,
        retailerEmail: order.retailerEmail,
        deliveryLocationId: order.deliveryLocationId,
        createdAt: order.createdAt,
        paymentStatus: order.paymentStatus,
        shippingStatus: order.shippingStatus,
        paymentMethod: order.paymentMethod,
        subtotalCents: order.subtotalCents,
        shippingCents: order.shippingCents,
        taxCents: order.taxCents,
        totalCents: order.totalCents,
        lines: order.lines,
        purchaseOrderIds: order.purchaseOrderIds
      })),
      purchaseOrders: purchaseOrders.map(po => ({
        id: po.legacyId,
        poNumber: po.poNumber,
        vendorOrderId: po.vendorOrderId,
        vendorOrderNumber: po.vendorOrderNumber,
        manufacturerId: po.manufacturerId,
        manufacturerName: po.manufacturerName,
        deliveryLocationId: po.deliveryLocationId,
        createdAt: po.createdAt,
        shippingStatus: po.shippingStatus,
        manufacturerTotalCents: po.manufacturerTotalCents,
        lines: po.lines
      })),
      tracking: tracking.map(event => ({
        id: event.legacyId,
        vendorOrderId: event.vendorOrderId,
        purchaseOrderId: event.purchaseOrderId,
        status: event.status,
        label: event.label,
        at: event.at,
        sample: true as const
      })),
      checkout: checkout ?? { shippingCents: 0, taxRateBps: 0 }
    }
  }
})

export const setSession = mutation({
  args: { role, actorId: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query('session').first()

    if (existing) {
      await ctx.db.patch(existing._id, args)
    } else {
      await ctx.db.insert('session', args)
    }
  }
})

export const ensureSeeded = mutation({
  args: {
    seed: v.object({
      companies: v.array(
        v.object({
          id: v.string(),
          kind: v.union(v.literal('distributor'), v.literal('retailer'), v.literal('manufacturer')),
          name: v.string(),
          email: v.string()
        })
      ),
      locations: v.array(
        v.object({
          id: v.string(),
          companyId: v.string(),
          name: v.string(),
          addressLine: v.string(),
          city: v.string(),
          state: v.string(),
          postalCode: v.string(),
          country: v.string()
        })
      ),
      skus: v.array(
        v.object({
          id: v.string(),
          productName: v.string(),
          sku: v.string(),
          barcode: v.union(v.string(), v.null()),
          description: v.union(v.string(), v.null()),
          brand: v.string(),
          productType: v.string(),
          manufacturerId: v.string(),
          manufacturerName: v.string(),
          category: v.string(),
          collection: v.union(v.string(), v.null()),
          packConfiguration: v.string(),
          unitSize: v.string(),
          casePriceCents: v.number(),
          discountedCasePriceCents: v.union(v.number(), v.null()),
          chargeTax: v.boolean(),
          availableQuantity: v.union(v.number(), v.null()),
          stockStatus: v.union(v.literal('In Stock'), v.literal('Out of Stock')),
          publicationStatus: v.union(v.literal('Scheduled'), v.literal('Published'), v.literal('Inactive')),
          image: v.union(v.string(), v.null()),
          tags: v.array(v.string()),
          dataQualityNote: v.optional(v.string())
        })
      ),
      cart: v.object({
        id: v.string(),
        retailerId: v.string(),
        lines: v.array(cartLine)
      }),
      orders: v.array(vendorOrder),
      purchaseOrders: v.array(purchaseOrder),
      tracking: v.array(trackingEvent),
      checkout: v.object({
        shippingCents: v.number(),
        taxRateBps: v.number()
      }),
      session: v.object({
        role,
        actorId: v.string()
      })
    })
  },
  handler: async (ctx, { seed }) => {
    const seeded = await ctx.db
      .query('meta')
      .withIndex('by_key', q => q.eq('key', 'seeded'))
      .unique()

    if (seeded?.value === 'true') {
      return { seeded: false }
    }

    for (const company of seed.companies) {
      const { id, ...rest } = company
      await ctx.db.insert('companies', { legacyId: id, ...rest })
    }

    for (const location of seed.locations) {
      const { id, ...rest } = location
      await ctx.db.insert('locations', { legacyId: id, ...rest })
    }

    for (const sku of seed.skus) {
      const { id, ...rest } = sku
      await ctx.db.insert('skus', { legacyId: id, ...rest })
    }

    await ctx.db.insert('carts', {
      legacyId: seed.cart.id,
      retailerId: seed.cart.retailerId,
      lines: seed.cart.lines
    })

    for (const order of seed.orders) {
      const { id, ...rest } = order
      await ctx.db.insert('orders', { legacyId: id, ...rest })
    }

    for (const po of seed.purchaseOrders) {
      const { id, ...rest } = po
      await ctx.db.insert('purchaseOrders', { legacyId: id, ...rest })
    }

    for (const event of seed.tracking) {
      const { id, ...rest } = event
      await ctx.db.insert('tracking', { legacyId: id, ...rest })
    }

    await ctx.db.insert('checkout', seed.checkout)
    await ctx.db.insert('session', seed.session)
    await ctx.db.insert('meta', { key: 'seeded', value: 'true' })

    return { seeded: true }
  }
})

export const replaceCartLines = mutation({
  args: { lines: v.array(cartLine) },
  handler: async (ctx, { lines }) => {
    const cart = await ctx.db.query('carts').first()

    if (!cart) {
      throw new Error('Cart was not seeded')
    }

    await ctx.db.patch(cart._id, { lines })
  }
})

export const persistPlacedOrder = mutation({
  args: {
    order: vendorOrder,
    purchaseOrders: v.array(purchaseOrder),
    tracking: trackingEvent
  },
  handler: async (ctx, args) => {
    const { id: orderId, ...order } = args.order
    await ctx.db.insert('orders', { legacyId: orderId, ...order })

    for (const po of args.purchaseOrders) {
      const { id, ...rest } = po
      await ctx.db.insert('purchaseOrders', { legacyId: id, ...rest })
    }

    const { id: trackId, ...tracking } = args.tracking
    await ctx.db.insert('tracking', { legacyId: trackId, ...tracking })

    const cart = await ctx.db.query('carts').first()

    if (cart) {
      await ctx.db.patch(cart._id, { lines: [] })
    }
  }
})

export const updateShipping = mutation({
  args: {
    vendorOrderId: v.string(),
    status: shippingStatus,
    actorRole: role,
    actorId: v.string()
  },
  handler: async (ctx, args) => {
    const orders = await ctx.db.query('orders').collect()
    const order = orders.find(item => item.legacyId === args.vendorOrderId || item.orderNumber === args.vendorOrderId)

    if (!order) return { ok: false as const }

    const purchaseOrders = await ctx.db.query('purchaseOrders').collect()

    if (args.actorRole === 'manufacturer') {
      const po = purchaseOrders.find(
        item => item.vendorOrderId === order.legacyId && item.manufacturerId === args.actorId
      )

      if (!po) return { ok: false as const }

      await ctx.db.patch(po._id, { shippingStatus: args.status })
      await ctx.db.patch(order._id, { shippingStatus: args.status })
    } else {
      await ctx.db.patch(order._id, { shippingStatus: args.status })

      for (const po of purchaseOrders.filter(item => item.vendorOrderId === order.legacyId)) {
        await ctx.db.patch(po._id, { shippingStatus: args.status })
      }
    }

    await ctx.db.insert('tracking', {
      legacyId: `track_${order.legacyId}_${args.status}_${Date.now()}`,
      vendorOrderId: order.legacyId,
      purchaseOrderId: order.purchaseOrderIds[0] ?? null,
      status: args.status,
      label: `Shipping updated to ${args.status} (sample data)`,
      at: new Date().toISOString(),
      sample: true
    })

    return { ok: true as const }
  }
})
