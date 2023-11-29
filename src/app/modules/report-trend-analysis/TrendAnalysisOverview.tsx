import { BarChart } from '@/_metronic/partials/content/chart/BarChart'
import { CategoryAnalysisPieChart } from './components/CategoryAnalysisPieChart'
import { TopEmployees } from './components/TopEmployee'
import { TopProduct } from './components/TopProduct'
import { TreatmentAnalysisPieChart } from './components/TreatmentAnalysisPieChart'

const TrendAnalysisOverview = () => {
  return (
    <>
      <div className='mt-8 mb-7'>
        <div className='row'>
          <div className='col-md-4'>
            <BarChart
              className='shadow-wit'
              color='info'
              title='Product'
              subtitle=''
              height='400px'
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
          <div className='col-md-4'>
            <BarChart
              className='shadow-wit'
              color='success'
              title='Transaction'
              subtitle=''
              height='400px'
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
          <div className='col-md-4'>
            <BarChart
              className='shadow-wit'
              color='primary'
              title='Sales'
              subtitle=''
              height='400px'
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
        <div className='row mt-15'>
          <div className='col-md-4'>
            <CategoryAnalysisPieChart className='shadow-wit' />
          </div>
          <div className='col-md-8'>
            <TopProduct className='shadow-wit-2' />
          </div>
        </div>
        <div className='row mt-15'>
          <div className='col-md-4'>
            <TreatmentAnalysisPieChart className='shadow-wit' />
          </div>
          <div className='col-md-8'>
            <TopEmployees className='shadow-wit-2' />
          </div>
        </div>
      </div>
    </>
  )
}

export default TrendAnalysisOverview
