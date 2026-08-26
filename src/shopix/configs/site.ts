export type SiteConfig = typeof siteConfig

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const siteConfig = {
  name: 'Next Wave Beverage',
  description:
    'Wholesale Ghost Energy 8.4 oz RTD cases from Next Wave Beverage in Union City. Authentic flavors. Zero sugars. No BS.',
  url: baseUrl,
  ogImage: `${baseUrl}/og-image.png`,
  links: {
    twitter: 'https://x.com',
    github: 'https://github.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://www.youtube.com'
  },
  creator: {
    name: 'Next Wave Beverage',
    url: 'https://localhost:3000/store'
  }
}
