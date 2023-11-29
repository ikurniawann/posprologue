import { BarChart } from '@/_metronic/partials/content/chart/BarChart'
import { InventoryAsset } from '../apps/dashboard/components/InventoryAsset'
import TopCities from './components/TopCities'
import TopOutlets from './components/TopOutlets'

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
          <BarChart
            className='area-wib shadow-wit'
            color='success'
            title='Revenue Sharing History'
            subtitle=''
            height='465px'
            series={[
              {
                name: 'Net Profit',
                data: [8500000, 17000000, 7000000, 12000000, 14000000, 22000000],
              },
              {
                name: 'Revenue',
                data: [10000000, 20000000, 10000000, 15000000, 17000000, 25000000],
              },
            ]}
            categories={['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
            total={80500000}
          />
          <BarChart
            className='mt-10 area-wib shadow-wit'
            color='primary'
            title='Service Sharing History'
            subtitle=''
            height='465px'
            series={[
              {
                name: 'Net Profit',
                data: [8500000, 17000000, 7000000, 12000000, 14000000, 22000000],
              },
              {
                name: 'Revenue',
                data: [10000000, 20000000, 10000000, 15000000, 17000000, 25000000],
              },
            ]}
            categories={['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
            total={80500000}
          />
        </div>
        <div className='col-xl-6'>
          <BarChart
            className='area-wib shadow-wit'
            color='info'
            title='Revenue & Service Sharing'
            subtitle='Area WIB'
            height='250px'
            series={[
              {
                name: 'Net Profit',
                data: [8500000, 17000000, 7000000, 12000000, 14000000, 22000000],
              },
              {
                name: 'Revenue',
                data: [10000000, 20000000, 10000000, 15000000, 17000000, 25000000],
              },
            ]}
            categories={['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
            total={80500000}
          />
          <BarChart
            className='area-wib mt-10 shadow-wit'
            color='warning'
            title='Revenue & Service Sharing'
            subtitle='Area WITA'
            height='250px'
            series={[
              {
                name: 'Net Profit',
                data: [8500000, 17000000, 7000000, 12000000, 14000000, 22000000],
              },
              {
                name: 'Revenue',
                data: [10000000, 20000000, 10000000, 15000000, 17000000, 25000000],
              },
            ]}
            categories={['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
            total={80500000}
          />
          <BarChart
            className='area-wib mt-10 shadow-wit'
            color='primary'
            title='Revenue & Service Sharing'
            subtitle='Area WIT'
            height='250px'
            series={[
              {
                name: 'Net Profit',
                data: [8500000, 17000000, 7000000, 12000000, 14000000, 22000000],
              },
              {
                name: 'Revenue',
                data: [10000000, 20000000, 10000000, 15000000, 17000000, 25000000],
              },
            ]}
            categories={['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
            total={80500000}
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
