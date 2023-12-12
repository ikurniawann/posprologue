import { BarChart } from '@/_metronic/partials/content/chart/BarChart'
import { CategoryAnalysisPieChart } from './components/CategoryAnalysisPieChart'
import { TopEmployees } from './components/TopEmployee'
import { TopTreatment } from './components/TopTreatment'
import { TreatmentAnalysisPieChart } from './components/TreatmentAnalysisPieChart'
import { useQueryResponseData } from './core/QueryResponseProvider'

const TrendAnalysisOverview = () => {
  const data = useQueryResponseData()

  // Sales
  let arrayOfSeriesSales: any = []
  let arrayOfLabelsSales: any = []
  // Transaction
  let arrayOfSeriesTransaction: any = []
  let arrayOfLabelsTransaction: any = []
  if (data && data?.trend_transaction !== undefined) {
    // Sales
    arrayOfSeriesSales = data?.trend_transaction?.map((obj) =>
      obj.total_sales !== undefined ? obj.total_sales : 0
    )
    arrayOfLabelsSales = data?.trend_transaction?.map((obj) =>
      obj.month !== undefined ? obj.month : ''
    )

    // Transaction
    arrayOfSeriesTransaction = data?.trend_transaction?.map((obj) =>
      obj.total_transaction !== undefined ? obj.total_transaction : 0
    )
    arrayOfLabelsTransaction = data?.trend_transaction?.map((obj) =>
      obj.month !== undefined ? obj.month : ''
    )
  }

  // Treatment
  let arrayOfSeriesTreatment: any = []
  let arrayOfLabelsTreatment: any = []
  if (data && data?.trend_product) {
    arrayOfSeriesTreatment = data?.trend_product?.map((obj) =>
      obj.total_qty !== undefined ? obj.total_qty : 0
    )
    arrayOfLabelsTreatment = data?.trend_product?.map((obj) =>
      obj.month !== undefined ? obj.month : ''
    )
  }

  return (
    <>
      <div className='mt-8 mb-7'>
        <div className='col-md-12 mb-12'>
          {data?.trend_transaction && (
            <BarChart
              className='shadow-wit'
              color='info'
              title='Sales'
              subtitle=''
              height='400px'
              series={[
                {
                  name: 'Transaction',
                  data: arrayOfSeriesSales,
                },
              ]}
              categories={arrayOfLabelsSales}
              total={data.summary_trend?.sales}
            />
          )}
        </div>
        <div className='col-md-12 mb-12'>
          {data?.trend_transaction && (
            <BarChart
              className='shadow-wit'
              color='success'
              title='Transaction'
              subtitle=''
              height='400px'
              series={[
                {
                  name: 'Transaction',
                  data: arrayOfSeriesTransaction,
                },
              ]}
              categories={arrayOfLabelsTransaction}
              total={data.summary_trend?.transaction}
              isCurrency={false}
            />
          )}
        </div>
        <div className='col-md-12 mb-12'>
          {data?.trend_product && (
            <BarChart
              className='shadow-wit'
              color='primary'
              title='Treatment'
              subtitle=''
              height='400px'
              series={[
                {
                  name: 'Treatment',
                  data: arrayOfSeriesTreatment,
                },
              ]}
              categories={arrayOfLabelsTreatment}
              total={data.summary_trend?.product}
              isCurrency={false}
            />
          )}
        </div>
        <div className='row'>
          <div className='col-md-4'>
            {data?.trend_category && (
              <CategoryAnalysisPieChart className='shadow-wit mb-10' data={data?.trend_category} />
            )}
            {data?.trend_treatment && (
              <TreatmentAnalysisPieChart className='shadow-wit' data={data?.trend_treatment} />
            )}
          </div>
          <div className='col-md-8'>
            <TopTreatment className='shadow-wit-2 mb-10' data={data?.top_five_product} />
            <TopEmployees className='shadow-wit-2' data={data?.top_five_therapist} />
          </div>
        </div>
        {/* <div className='row mt-15'>
          <div className='col-md-4'>
            <CategoryAnalysisPieChart className='shadow-wit' />
          </div>
          <div className='col-md-8'>
            <TopTreatment className='shadow-wit-2' data={data?.top_five_product} />
          </div>
        </div> */}
        {/* <div className='row mt-15'>
          <div className='col-md-4'>
            <TreatmentAnalysisPieChart className='shadow-wit' />
          </div>
          <div className='col-md-8'>
            <TopEmployees className='shadow-wit-2' data={data?.top_five_therapist} />
          </div>
        </div> */}
      </div>
    </>
  )
}

export default TrendAnalysisOverview
