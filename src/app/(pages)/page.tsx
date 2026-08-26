import ContentCard from '@/components/layout/content-card'
import PortalPicker from '@/views/pages/caseflow/portal-picker'

const Home = () => {
  return (
    <ContentCard>
      <div className='mb-6 space-y-1'>
        <h1 className='text-2xl font-semibold'>Choose a surface</h1>
        <p className='text-muted-foreground text-sm'>
          One Caseflow database. Distributor, vendor, manufacturer, and store all read the same orders.
        </p>
      </div>
      <PortalPicker />
    </ContentCard>
  )
}

export default Home
