import { KTCard } from '@/_metronic/helpers'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { ReportTopProductTable } from './table/ReportTopProductTable'
import { ReportTopProductListToolbar } from './components/header/ReportTopProductListToolbar'

const ReportTopProductList = () => {

  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ReportTopProductListToolbar />
        <ReportTopProductTable />
      </KTCard>
    </>
  )
}

const ReportTopProductListWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ReportTopProductList />
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export { ReportTopProductListWrapper }
