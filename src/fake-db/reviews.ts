// Type Imports
import type { Review } from '@/types/review'

const PRODUCTS = [
  {
    name: 'iPhone 14 Pro',
    description: 'Super Retina XDR display footnote Pro Motion technology',
    image: 'product-1.webp'
  },
  { name: 'Echo Dot (4th Gen)', description: 'Echo Dot Smart speaker with Alexa', image: 'product-2.webp' },
  { name: 'Dohioue Wall Clock', description: 'Modern 10 Inch Battery Operated Wall Clocks', image: 'product-3.webp' },
  {
    name: 'INZCOU Running Shoes',
    description: 'Lightweight Tennis Shoes Non Slip Gym Workout Shoes',
    image: 'product-4.webp'
  },
  {
    name: 'Apple Watch Series 7',
    description: 'Starlight Aluminum Case with Starlight Sport Band.',
    image: 'product-5.webp'
  },
  { name: 'Meta Quest 2', description: 'Advanced All-In-One Virtual Reality Headset', image: 'product-6.webp' },
  {
    name: 'MacBook Pro 16',
    description: 'Laptop M2 Pro chip with 12-core CPU and 19-core GPU',
    image: 'product-7.webp'
  },
  { name: 'SAMSUNG Galaxy S22 Ultra', description: 'Android Smartphone, 256GB, 8K Camera', image: 'product-8.webp' },
  {
    name: 'Air Jordan',
    description: 'Air Jordan is a line of basketball shoes produced by Nike',
    image: 'product-9.webp'
  },
  { name: 'VISKABACKA', description: 'Armchair, Skartofta black/light grey', image: 'product-10.webp' },
  { name: 'iPad Air', description: 'Powerful. Colorful. Wonderful. 10.9-inch display', image: 'product-11.webp' },
  { name: 'Sony WH-1000XM5', description: 'Industry leading noise canceling headphones', image: 'product-12.webp' },
  {
    name: 'Nintendo Switch OLED',
    description: '7-inch OLED screen with wide adjustable stand',
    image: 'product-13.webp'
  },
  { name: 'Kindle Paperwhite', description: 'The thinnest, lightest Kindle Paperwhite yet', image: 'product-14.webp' },
  { name: 'GoPro HERO11', description: 'Action camera with 5.3K60 Ultra HD video', image: 'product-15.webp' },
  { name: 'Dyson V15 Detect', description: 'Laser reveals the dust you cannot see', image: 'product-16.webp' }
]

const REVIEWERS = [
  { name: 'Zane Scraggs', email: 'zscraggs0@flavors.me', avatar: null },
  { name: 'Stacey Hallgalley', email: 'shallgalley1@google.nl', avatar: '1.webp' },
  { name: 'Francyne Coulthurst', email: 'fcoulthurst2@upenn.edu', avatar: '2.webp' },
  { name: 'Nate De Mitris', email: 'nde3@intel.com', avatar: null },
  { name: 'Ethel Zanardii', email: 'ezanardii4@mapy.cz', avatar: '3.webp' },
  { name: 'Fancy Tweedell', email: 'ftweedell5@telegraph.co.uk', avatar: null },
  { name: 'Abeu Gregorace', email: 'agregorace6@godaddy.com', avatar: '4.webp' },
  { name: 'Sibylle Goodacre', email: 'sgoodacre7@washingtonpost.com', avatar: '5.webp' },
  { name: 'Gisela Leppard', email: 'gleppard8@yandex.ru', avatar: '6.webp' },
  { name: 'Hilario Wheldon', email: 'hwheldon9@apple.com', avatar: '7.webp' },
  { name: 'Carlin Bunford', email: 'cbunford10@amazon.com', avatar: '8.webp' },
  { name: 'Pietra Maginnis', email: 'pmaginnis11@nifty.com', avatar: null },
  { name: 'Odo Borthwick', email: 'oborthwick12@twitter.com', avatar: '9.webp' },
  { name: 'Shaine Arthy', email: 'sarthy13@yelp.com', avatar: null },
  { name: 'Yolanda Gilliatt', email: 'ygilliatt14@hhs.gov', avatar: '10.webp' },
  { name: 'Brent Draisey', email: 'bdraisey15@blogspot.com', avatar: '1.webp' },
  { name: 'Theadora Mafham', email: 'tmafham16@nhs.uk', avatar: null },
  { name: 'Karli Paye', email: 'kpaye17@fda.gov', avatar: '2.webp' },
  { name: 'Lorry Ennever', email: 'lennever18@mac.com', avatar: '3.webp' },
  { name: 'Bryana Pead', email: 'bpead19@paypal.com', avatar: null }
]

const DATES = [
  '28 May 2020',
  '21 Mar 2021',
  '10 Aug 2020',
  '18 Dec 2021',
  '12 Jun 2020',
  '23 Nov 2020',
  '08 Sept 2020',
  '10 Jun 2021',
  '20 Apr 2020',
  '21 Aug 2020',
  '15 Jan 2021',
  '04 Feb 2021',
  '29 Mar 2020',
  '07 Jul 2021',
  '30 Oct 2020',
  '11 May 2021',
  '25 Sep 2020',
  '14 Dec 2020',
  '02 Jan 2021',
  '19 Nov 2021'
]

const STATUSES: Review['status'][] = [
  'Published',
  'Published',
  'Published',
  'Pending',
  'Pending',
  'Pending',
  'Pending',
  'Pending',
  'Published',
  'Pending',
  'Published',
  'Pending',
  'Published',
  'Published',
  'Pending',
  'Pending',
  'Published',
  'Published',
  'Pending',
  'Published'
]

export const reviews: Review[] = Array.from({ length: 100 }, (_, i) => {
  const product = PRODUCTS[i % PRODUCTS.length]
  const reviewer = REVIEWERS[i % REVIEWERS.length]
  const dateIdx = i % DATES.length
  const statusIdx = i % STATUSES.length

  return {
    id: i + 1,
    product_name: product.name,
    product_description: product.description,
    product_image: product.image,
    reviewer_name: reviewer.name,
    reviewer_email: reviewer.email,
    reviewer_avatar: reviewer.avatar,
    rating: (i % 5) + 1,
    date: DATES[dateIdx],
    status: STATUSES[statusIdx]
  }
})
