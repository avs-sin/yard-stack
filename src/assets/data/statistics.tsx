import {
  RiTicket2Line,
  RiShoppingCartLine,
  RiMoneyDollarCircleLine,
  RiBookmarkLine,
  RiWalletLine,
  RiCalendarLine
} from '@remixicon/react'

import { getDashboardOrderCount, getEarningInsights } from '@/fake-db/caseflow/dashboard-fixtures'
import type { StatisticsCardProps } from '@/views/pages/dashboard/statistics-card-03'

const insights = getEarningInsights()
const orderCount = getDashboardOrderCount()

export const statisticsCardData: StatisticsCardProps[] = [
  {
    icon: <RiTicket2Line />,
    title: 'Order total',
    value: insights.totalEarning,
    trend: 'up',
    changePercentage: 'Fixture',
    badgeContent: 'Tuscan Cove restocks'
  },
  {
    icon: <RiShoppingCartLine />,
    title: 'Total Orders',
    value: String(orderCount),
    trend: 'up',
    changePercentage: 'Fixture',
    badgeContent: 'July + August 2026'
  },
  {
    icon: <RiMoneyDollarCircleLine />,
    title: 'August',
    value: insights.statData.find(item => item.title === 'August')?.amount ?? insights.totalEarning,
    trend: 'up',
    changePercentage: 'Fixture',
    badgeContent: 'Current month'
  },
  {
    icon: <RiBookmarkLine />,
    title: 'July',
    value: insights.statData.find(item => item.title === 'July')?.amount ?? insights.totalEarning,
    trend: 'up',
    changePercentage: 'Fixture',
    badgeContent: 'Prior month'
  }
]

export const statData = [
  {
    icon: <RiWalletLine />,
    title: 'Total',
    amount: insights.statData[0]?.amount ?? insights.totalEarning,
    progress: insights.statData[0]?.progress ?? 100
  },
  {
    icon: <RiCalendarLine />,
    title: 'July',
    amount: insights.statData[1]?.amount ?? '$0.00',
    progress: insights.statData[1]?.progress ?? 0
  },
  {
    icon: <RiMoneyDollarCircleLine />,
    title: 'August',
    amount: insights.statData[2]?.amount ?? '$0.00',
    progress: insights.statData[2]?.progress ?? 0
  }
]
