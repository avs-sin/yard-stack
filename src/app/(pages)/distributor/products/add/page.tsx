import ContentCard from '@/components/layout/content-card'
import DistributorProductTabLayout from '@/views/pages/products/distributor-product-tab-layout'
import ProductAddView from '@/views/pages/products/add'

const DistributorProductAddPage = () => {
  return (
    <DistributorProductTabLayout>
      <ContentCard>
        <ProductAddView />
      </ContentCard>
    </DistributorProductTabLayout>
  )
}

export default DistributorProductAddPage
