import {AchievementProgress} from './components/AchievementProgress'
import {AverageCard} from './components/AverageCard'
import {StatisticChart} from './components/StatisticChart'

const ForecastOverview = () => {
  return (
    <>
      <div className='mt-8'>
        <h4>Summary Information</h4>
        <div className='d-flex flex-row gap-4 mt-8'>
          <div className='flex-fill'>
            <AverageCard
              className='card-xl mb-xl-8 shadow-wit'
              color='white'
              title='Average Sales'
              subtitle='Sales Reports'
              description='Rp. 145.000.000'
              descriptionColor='info'
            />
          </div>
          <div className='flex-fill'>
            <AverageCard
              className='card-xl mb-xl-8 shadow-wit'
              color='white'
              title='Average Treatments'
              subtitle='Sales Reports'
              description='Rp. 425.000'
              descriptionColor='warning'
            />
          </div>
          <div className='flex-fill'>
            <AverageCard
              className='card-xl mb-xl-8 shadow-wit'
              color='white'
              title='Average Transactions'
              subtitle='Sales Reports'
              description='15'
              descriptionColor='primary'
            />
          </div>
        </div>
      </div>

      <div className='row g-5 g-xl-8 mt-1'>
        <div className='col-xl-6'>
          <AchievementProgress
            className='primary shadow-wit'
            chartColor='primary'
            chartHeight='250'
            title='Sales Achievement'
            subTitle='Compared to your target'
            bar={74}
            actual='Rp. 115.000.000'
            target='Rp. 152.500.000'
          />
        </div>

        <div className='col-xl-6'>
          <AchievementProgress
            className='success shadow-wit'
            chartColor='success'
            chartHeight='250'
            title='Treatments Achievement'
            subTitle='Compared to your target'
            bar={62}
            actual='Rp. 115.000.000'
            target='Rp. 152.500.000'
          />
        </div>
      </div>

      <div className='col-xl-12 mt-15 mb-3'>
        <StatisticChart
          className='area-wib shadow-wit'
          color='primary'
          title='Recent Statistics'
          subtitle=''
        />
      </div>
    </>
  )
}

export default ForecastOverview
