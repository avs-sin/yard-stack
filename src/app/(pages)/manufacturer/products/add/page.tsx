import ContentCard from '@/components/layout/content-card'
import ManufacturerProductTabLayout from '@/views/pages/products/manufacturer-product-tab-layout'
import ProductAddView from '@/views/pages/products/add'

const ManufacturerProductAddPage = () => {
  return (
    <ManufacturerProductTabLayout>
      <ContentCard>
        <ProductAddView />
      </ContentCard>
    </ManufacturerProductTabLayout>
  )
}

export default ManufacturerProductAddPage
