import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'

const ProductAddPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products/add')
  if (session.role === 'manufacturer') redirect('/manufacturer/products/add')
  redirect('/vendor/catalog')
}

export default ProductAddPage
