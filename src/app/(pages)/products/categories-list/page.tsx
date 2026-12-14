import { redirect } from 'next/navigation'

import { getCaseflowSession } from '@/lib/caseflow-session'

const ProductCategoryListPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products/categories')
  if (session.role === 'manufacturer') redirect('/manufacturer/products/categories')
  redirect('/vendor/catalog')
}

export default ProductCategoryListPage
