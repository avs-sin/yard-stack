import { redirect } from 'next/navigation'

import ContentCard from '@/components/layout/content-card'
import { getCaseflowSession } from '@/lib/caseflow-session'
import ProductAddView from '@/views/pages/products/add'

const ProductAddPage = async () => {
  const session = await getCaseflowSession()

  if (!session || session.role === 'distributor') redirect('/distributor/products/add')
  if (session.role === 'manufacturer') redirect('/manufacturer/products/add')

  return (
    <ContentCard>
      <ProductAddView />
    </ContentCard>
  )
}

export default ProductAddPage
