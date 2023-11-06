import {CategoryAnalysisPieChart} from './components/CategoryAnalysisPieChart'
import {ProductAnalysisChart} from './components/ProductAnalysisChart'
import {SalesAnalysisChart} from './components/SalesAnalysisChart'
import {TopEmployees} from './components/TopEmployee'
import {TopProduct} from './components/TopProduct'
import {TransactionAnalysisChart} from './components/TransactionAnalysisChart'
import {TreatmentAnalysisPieChart} from './components/TreatmentAnalysisPieChart'

const TrendAnalysisOverview = () => {
  return (
    <>
      <div className='mt-8 mb-7'>
        <div className='row'>
          <div className='col-md-4'>
            <ProductAnalysisChart className='shadow-wit' />
          </div>
          <div className='col-md-4'>
            <TransactionAnalysisChart className='shadow-wit' />
          </div>
          <div className='col-md-4'>
            <SalesAnalysisChart className='shadow-wit' />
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
