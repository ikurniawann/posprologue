import { BarChart } from '@/_metronic/partials/content/chart/BarChart'
import { AverageCard } from './components/AverageCard'

const RushHourOverview = () => {
  return (
    <>
      <div className='mt-8 mb-7'>
        <div className='row'>
          <div className='flex-column gap-4 col-md-4'>
            <div className='flex-fill'>
              <AverageCard
                className='card-xl mb-xl-5 shadow-wit'
                color='white'
                title='Quantity'
                description='100'
                descriptionColor='info'
              />
            </div>
            <div className='flex-fill'>
              <AverageCard
                className='card-xl mb-xl-5 mt-10 shadow-wit'
                color='white'
                title='Transaction'
                description='200'
                descriptionColor='warning'
              />
            </div>
            <div className='flex-fill'>
              <AverageCard
                className='card-xl mb-xl-5 mt-10 shadow-wit'
                color='white'
                title='Sales'
                description='Rp. 1.526.050'
                descriptionColor='primary'
              />
            </div>
          </div>
          <div className='col-md-8'>
            <BarChart
              className='shadow-wit'
              color='primary'
              title='Sales'
              subtitle=''
              height='260px'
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
      </div>
    </>
  )
}

export default RushHourOverview
