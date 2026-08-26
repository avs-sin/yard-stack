import ContentCard from '@/components/layout/content-card'
import StatisticsCard from '@/views/pages/dashboard/statistics-card-03'
import EarningInsightsCard from '@/views/pages/dashboard/chart-earning-insights'
import UserOrderCard from '@/views/pages/dashboard/widget-user-order'
import OrdersCard from '@/views/pages/dashboard/widget-orders'
import PopularProductCard from '@/views/pages/dashboard/widget-popular-product'
import ProductListTable from '@/views/pages/products/list/table/product-list-table'
import type { Product } from '@/types/product'
import type { StatisticsCardProps } from '@/views/pages/dashboard/statistics-card-03'
import { RiBankCardLine, RiMoneyDollarCircleLine, RiWalletLine } from '@remixicon/react'
import { getEarningInsights } from '@/fake-db/caseflow/dashboard-fixtures'
import type { ProductTableMode } from '@/views/pages/products/list/table/product-list-table'

const earningInsights = getEarningInsights()
const earningStatIcons = [<RiWalletLine key='total' />, <RiMoneyDollarCircleLine key='july' />, <RiBankCardLine key='august' />]
const earningStatData = earningInsights.statData.map((item, index) => ({
  ...item,
  icon: earningStatIcons[index]
}))

type PopularProduct = {
  img: string
  productName: string
  price: string
  visits: string
}

type Props = {
  products: Product[]
  statistics: StatisticsCardProps[]
  popularProducts: PopularProduct[]
  mode?: ProductTableMode
}

const CommerceDashboard = ({ products, statistics, popularProducts, mode = 'full' }: Props) => {
  return (
    <>
      <ContentCard className='grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-6'>
        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:col-span-2'>
          {statistics.map((card, index) => (
            <StatisticsCard
              key={index}
              icon={card.icon}
              title={card.title}
              value={card.value}
              trend={card.trend}
              changePercentage={card.changePercentage}
              badgeContent={card.badgeContent}
            />
          ))}
        </div>
        <EarningInsightsCard
          title='Earning insights'
          subTitle='July and August 2026 restaurant restocks'
          totalEarning={earningInsights.totalEarning}
          trend={earningInsights.trend}
          changePercentage={earningInsights.changePercentage}
          description={earningInsights.description}
          chartData={earningInsights.chartData}
          statData={earningStatData}
          className='col-span-full lg:max-xl:-order-1 xl:col-span-4'
        />
        <UserOrderCard className='xl:col-span-2' />
        <OrdersCard className='xl:col-span-2' />
        <PopularProductCard
          title='Popular product'
          subTitle='Cases purchased by Tuscan Cove'
          productsData={popularProducts}
          className='xl:col-span-2'
        />
        <div className='col-span-full'>
          <ProductListTable data={products} mode={mode} />
        </div>
      </ContentCard>
    </>
  )
}

export default CommerceDashboard
