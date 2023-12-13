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
              title='Transaction'
              subtitle=''
              height='260px'
              series={[
                {
                  name: 'Quantity',
                  data: [200, 300, 100, 240, 540],
                },
              ]}
              categories={['Top 1', 'Top 2', 'Top 3', 'Top 4', 'Top 5']}
              total={1380}
              isCurrency={false}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default RushHourOverview
