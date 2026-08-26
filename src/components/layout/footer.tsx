// Next Imports
import Link from 'next/link'

// SVG Imports
import FacebookIcon from '@/assets/svg/facebook-icon'
import GithubIcon from '@/assets/svg/github-icon'
import InstagramIcon from '@/assets/svg/instagram-icon'
import TwitterIcon from '@/assets/svg/twitter-icon'

const Footer = () => {
  return (
    <footer>
      <div className='mx-auto flex size-full max-w-384 items-center justify-between gap-3 p-6 max-md:flex-col sm:px-6'>
        <p className='text-muted-foreground text-center text-sm text-balance'>
          {`©${new Date().getFullYear()}`}{' '}
          <Link href='#' className='text-primary'>
            shadcn/studio
          </Link>
        </p>
        <div className='text-muted-foreground *:hover:text-primary flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm whitespace-nowrap'>
          <Link href='#'>All Products</Link>
          <Link href='#'>Countries</Link>
          <Link href='#'>License</Link>
          <Link href='#'>FAQ</Link>
          <Link href='#'>Support</Link>
        </div>
        <div className='text-muted-foreground *:hover:text-primary flex items-center gap-5'>
          <Link href='#'>
            <FacebookIcon className='size-4' />
          </Link>
          <Link href='#'>
            <InstagramIcon className='size-4' />
          </Link>
          <Link href='#'>
            <GithubIcon className='size-4' />
          </Link>
          <Link href='#'>
            <TwitterIcon className='size-4' />
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
