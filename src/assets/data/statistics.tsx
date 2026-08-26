// Third-party Imports
import {
  RiTicket2Line,
  RiShoppingCartLine,
  RiMoneyDollarCircleLine,
  RiBookmarkLine,
  RiWalletLine,
  RiBankCardLine
} from '@remixicon/react'

// Type Imports
import type { StatisticsCardProps } from '@/views/pages/dashboard/statistics-card-03'

export const statisticsCardData: StatisticsCardProps[] = [
  {
    icon: <RiTicket2Line />,
    title: 'Total Sales',
    value: '$13.4k',
    trend: 'up',
    changePercentage: '+38%',
    badgeContent: 'Last 6 months'
  },
  {
    icon: <RiShoppingCartLine />,
    title: 'Total Orders',
    value: '155K',
    trend: 'up',
    changePercentage: '+22%',
    badgeContent: 'Last 4 months'
  },
  {
    icon: <RiMoneyDollarCircleLine />,
    title: 'Total Profit',
    value: '$89.34k',
    trend: 'down',
    changePercentage: '-16%',
    badgeContent: 'Last One year'
  },
  {
    icon: <RiBookmarkLine />,
    title: 'Bookmarks',
    value: '$1,200',
    trend: 'up',
    changePercentage: '+38%',
    badgeContent: 'Last 6 months'
  }
]

export const statData = [
  {
    icon: <RiWalletLine />,
    title: 'Earning',
    amount: '$1,236',
    progress: 50
  },
  {
    icon: <RiMoneyDollarCircleLine />,
    title: 'Profit',
    amount: '$2,300',
    progress: 75
  },
  {
    icon: <RiBankCardLine />,
    title: 'Expense',
    amount: '$1,500',
    progress: 75
  }
]
