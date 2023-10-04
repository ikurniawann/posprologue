import { StatisticsWidget5 } from '../../../_metronic/partials/widgets'
import { AchievementProgress } from './components/AchievementProgress'
import { AverageCard } from './components/AverageCard'
import { MonthlyTransaction } from './components/MonthlyTransaction'
import { StatisticChart } from './components/StatisticChart'

const RushHourOverview = () => {
  return (
    <>
      <div className='mt-8 mb-7'>
        <div className='row'>
          <div className='flex-column gap-4 mt-8 col-md-4'>
            <div className='flex-fill'>
              <AverageCard
                className='card-xl mb-xl-5'
                color='white'
                title='Quantity'
                description='Rp. 145.000.000'
                descriptionColor='info'
              />
            </div>
            <div className='flex-fill'>
              <AverageCard
                className='card-xl mb-xl-5'
                color='white'
                title='Transaction'
                description='Rp. 425.000'
                descriptionColor='warning'
              />
            </div>
            <div className='flex-fill'>
              <AverageCard
                className='card-xl mb-xl-5'
                color='white'
                title='Sales'
                description='15'
                descriptionColor='primary'
              />
            </div>
          </div>
          <div className='col-md-8'>
            <MonthlyTransaction className='' />
          </div>
        </div>
      </div>
    </>
  )
}

export default RushHourOverview