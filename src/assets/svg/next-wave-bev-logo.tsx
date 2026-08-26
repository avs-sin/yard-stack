import type { SVGAttributes } from 'react'

/** Next Wave mark — hex badge with a visible rim so it reads on dark headers. */
const NextWaveBevLogo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg width='1em' height='1em' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M16 2.2 27.6 8.9v13.4L16 29.8 4.4 22.3V8.9L16 2.2Z'
        fill='#0B3A4A'
        stroke='#2EE0D0'
        strokeWidth='1.6'
        strokeLinejoin='round'
      />
      <circle cx='20.2' cy='10.4' r='2.4' stroke='#F5D76E' strokeWidth='1.7' />
      <path
        d='M7 19.8c3.1-3.6 4.9 2.4 8.4-1.1 3.1-3.1 5.2-.5 10.1-3.7'
        stroke='#E8FBFF'
        strokeWidth='2.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default NextWaveBevLogo
