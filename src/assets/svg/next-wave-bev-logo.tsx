// React Imports
import type { SVGAttributes } from 'react'

/** Original distributor mark. No official Next Wave Bev press asset was available. */
const NextWaveBevLogo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg width='1em' height='1em' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <rect width='32' height='32' rx='16' fill='#0A3D54' />
      <circle cx='16' cy='10.2' r='3.35' fill='#F5D76E' />
      <path
        d='M4 16.4c2.6 0 2.6 2.15 5.2 2.15S11.8 16.4 14.4 16.4s2.6 2.15 5.2 2.15 2.6-2.15 5.2-2.15 2.6 2.15 5.2 2.15V22c-2.6 0-2.6-2.15-5.2-2.15S22.2 22 19.6 22s-2.6-2.15-5.2-2.15S11.8 22 9.2 22 6.6 19.85 4 19.85V16.4Z'
        fill='#2BB3C9'
      />
      <path
        d='M4 20.55c2.6 0 2.6 2.05 5.2 2.05S11.8 20.55 14.4 20.55s2.6 2.05 5.2 2.05 2.6-2.05 5.2-2.05 2.6 2.05 5.2 2.05V28H4v-7.45Z'
        fill='#E8FBFF'
      />
    </svg>
  )
}

export default NextWaveBevLogo
