import { CategoryAnalysisPieChart } from './components/CategoryAnalysisPieChart'
import { ProductAnalysisChart } from './components/ProductAnalysisChart'
import { SalesAnalysisChart } from './components/SalesAnalysisChart'
import { TopEmployees } from './components/TopEmployee'
import { TopProduct } from './components/TopProduct'
import { TransactionAnalysisChart } from './components/TransactionAnalysisChart'
import { TreatmentAnalysisPieChart } from './components/TreatmentAnalysisPieChart'

const TrendAnalysisOverview = () => {
  return (
    <>
      <div className='mt-8 mb-7'>
        <div className='row'>
          <div className='col-md-4'>
            <ProductAnalysisChart className='' />
          </div>
          <div className='col-md-4'>
            <TransactionAnalysisChart className='' />
          </div>
          <div className='col-md-4'>
            <SalesAnalysisChart className='' />
          </div>
        </div>
        <div className='row mt-8'>
          <div className='col-md-4'>
            <CategoryAnalysisPieChart className=''/>
          </div>
          <div className='col-md-8'>
            <TopProduct className=''/>
          </div>
        </div>
        <div className='row mt-8'>
        <div className='col-md-4'>
            <TreatmentAnalysisPieChart className=''/>
          </div>
          <div className='col-md-8'>
            <TopEmployees className=''/>
          </div>
        </div>
      </div>
    </>
  )
}

export default TrendAnalysisOverview