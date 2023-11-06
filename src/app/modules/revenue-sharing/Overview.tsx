import {InventoryAsset} from '../apps/dashboard/components/InventoryAsset'
import {RevenueSharingHistory} from './components/ReveueSharingHistroy'
import {ServiceSharingHistory} from './components/ServiceSharingHistory'
import TopOutlets from './components/TopOutlets'
import TopCities from './components/TopCities'
import {RevenueSharingChart} from './components/RevenueSharingChart'

const Overview = () => {
  return (
    <>
      <div className='mt-8'>
        <h4>Summary Information</h4>
        <div className='d-flex flex-row gap-4'>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='white'
              iconColor='primary'
              title='Rp 3.150.000.000'
              description='Revenue'
            />
          </div>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='bank'
              color='dark'
              iconColor='white'
              title='Rp 346.500.000'
              titleColor='white'
              descriptionColor='white'
              description='Taxes'
            />
          </div>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='briefcase'
              color='success'
              iconColor='white'
              title='Rp 260.330.578,51'
              titleColor='white'
              descriptionColor='white'
              description='Services'
            />
          </div>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-pie-simple'
              color='warning'
              iconColor='white'
              title='Rp 2.603.305.785,12'
              titleColor='white'
              descriptionColor='white'
              description='Revenue After Taxes Services'
            />
          </div>
        </div>
      </div>

      <div className='row g-5 g-xl-8 pt-10'>
        <div className='col-xl-6'>
          <RevenueSharingHistory className='card-flush shadow-wit' />
          <ServiceSharingHistory className='card-flush mt-10 shadow-wit' />
        </div>
        <div className='col-xl-6'>
          <RevenueSharingChart
            className='area-wib shadow-wit'
            color='info'
            title='Revenue & Service Sharing'
            subtitle='Area WIB'
          />
          <RevenueSharingChart
            className='area-wib mt-10 shadow-wit'
            color='warning'
            title='Revenue & Service Sharing'
            subtitle='Area WITA'
          />
          <RevenueSharingChart
            className='area-wib mt-10 shadow-wit'
            color='primary'
            title='Revenue & Service Sharing'
            subtitle='Area WIT'
          />
        </div>
      </div>

      <div className='row g-5 g-xl-8 pt-10'>
        <div className='col-xl-6'>
          <TopOutlets />
        </div>
        <div className='col-xl-6'>
          <TopCities />
        </div>
      </div>
    </>
  )
}

export default Overview
