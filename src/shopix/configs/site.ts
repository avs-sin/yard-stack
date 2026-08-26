export type SiteConfig = typeof siteConfig

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const siteConfig = {
  name: 'Next Wave Beverage',
  description:
    'Wholesale Ghost Energy, LAVA cocktail mixers, and Seven Giants non-alcoholic tequila from Next Wave Beverage in Union City.',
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
