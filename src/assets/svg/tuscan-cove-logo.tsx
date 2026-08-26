// React Imports
import type { SVGAttributes } from 'react'

/** Original vendor mark for Tuscan Cove. No official logo file was available. */
const TuscanCoveLogo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg width='1em' height='1em' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <rect width='32' height='32' rx='16' fill='#C45C26' />
      <circle cx='22.4' cy='9.6' r='3.2' fill='#F4C430' />
      <path
        d='M11.2 6.4c-2.55 3.7-3.7 6.85-3.7 10.05 0 1.7 1.15 2.7 2.45 2.7h2.5c1.3 0 2.45-1 2.45-2.7 0-3.2-1.15-6.35-3.7-10.05Z'
        fill='#2F4A22'
      />
      <rect x='10.45' y='18.9' width='1.5' height='2.35' rx='0.4' fill='#3F2E14' />
      <path d='M4 22.2c3.1-1.7 6.4-2.55 12-2.55s8.9.85 12 2.55V28H4v-5.8Z' fill='#1D6A7A' />
      <path
        d='M4 23.55c2.55 0 2.55 1.55 5.1 1.55s2.55-1.55 5.1-1.55 2.55 1.55 5.1 1.55 2.55-1.55 5.1-1.55 2.55 1.55 5.1 1.55V28H4v-4.45Z'
        fill='#14839A'
      />
    </svg>
  )
}

export default TuscanCoveLogo
