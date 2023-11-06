import {AverageCard} from './components/AverageCard'
import {MonthlyTransaction} from './components/MonthlyTransaction'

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
            <MonthlyTransaction className='shadow-wit' />
          </div>
        </div>
      </div>
    </>
  )
}

export default RushHourOverview
