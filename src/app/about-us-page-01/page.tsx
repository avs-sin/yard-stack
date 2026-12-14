import AboutUs from '@/components/shadcn-studio/blocks/about-us-page-01/about-us-page-01'
import { RiSparkling2Line, RiFocus2Line, RiStarLine, RiMedalLine } from "@remixicon/react"

const stats = [
  {
    icon: (
      <RiSparkling2Line
      />
    ),
    value: '20+',
    description: 'Years of Experience'
  },
  {
    icon: (
      <RiFocus2Line
      />
    ),
    value: '70+',
    description: 'Successful Projects'
  },
  {
    icon: (
      <RiStarLine
      />
    ),
    value: '550+',
    description: 'Customer Reviews'
  },
  {
    icon: (
      <RiMedalLine
      />
    ),
    value: '25',
    description: 'Achieve Awards'
  }
]

const AboutUsPage = () => {
  return <AboutUs stats={stats} />
}

export default AboutUsPage
