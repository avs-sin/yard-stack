import Link from 'next/link'

import StoreBrandLockup from '@/shopix/components/layout/store-brand-lockup'

const AuthLogo = () => {
  return (
    <Link href='/store' className='inline-flex items-center justify-center'>
      <StoreBrandLockup />
    </Link>
  )
}

export default AuthLogo
