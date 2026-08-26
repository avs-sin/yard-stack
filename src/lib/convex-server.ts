import { ConvexHttpClient } from 'convex/browser'

import { api } from '../../convex/_generated/api'

export function getConvexUrl() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL

  if (!url) {
    throw new Error('NEXT_PUBLIC_CONVEX_URL is not set. Run `npx convex dev` and copy the URL into `.env.local`.')
  }

  return url
}

export function getConvexClient() {
  return new ConvexHttpClient(getConvexUrl())
}

export { api }
