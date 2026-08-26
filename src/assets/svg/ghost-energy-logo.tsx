// React Imports
import type { SVGAttributes } from 'react'

/** Original manufacturer mark: ghost + energy. Not an official Ghost Energy logo. */
const GhostEnergyLogo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg width='1em' height='1em' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <rect width='32' height='32' rx='16' fill='#121212' />
      <rect x='1.25' y='1.25' width='29.5' height='29.5' rx='14.75' stroke='#C8F542' strokeWidth='1.7' />
      <path
        d='M16 7.1c-4.15 0-7.15 3.05-7.15 7.15v8.35c0 .72.78 1.16 1.4.78l1.55-1 1.42 1.02c.48.34 1.13.34 1.61 0l1.17-.84 1.17.84c.48.34 1.13.34 1.61 0l1.42-1.02 1.55 1c.62.38 1.4-.06 1.4-.78V14.25C23.15 10.15 20.15 7.1 16 7.1Z'
        fill='#F4F4F5'
      />
      <ellipse cx='13.25' cy='14.15' rx='1.35' ry='1.7' fill='#121212' />
      <ellipse cx='18.75' cy='14.15' rx='1.35' ry='1.7' fill='#121212' />
      <path d='M17.05 16.55 15.2 20.15h1.4l-.75 2.35 2.95-4.2h-1.4l1.05-1.75h-1.4Z' fill='#C8F542' />
    </svg>
  )
}

export default GhostEnergyLogo
