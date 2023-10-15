import { FC } from 'react'
import { Link } from 'react-router-dom'
import { KTCard, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { ForecastTargetSalesListFilter } from './components/header/ForecastTargetSalesListFilter'
import { ForecastTargetSalesSearchComponent } from './components/header/ForecastTargetSalesSearchComponent'
import { ForecastTargetSalesTable } from './table/ForecastTargetSalesTable'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'

const ForecastTargetSalesListPage: FC = () => {
  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <ForecastTargetSalesSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<ForecastTargetSalesListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/sales-marketing/forecast-target-sales/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Forecast & Target Sales Configuration
                </button>
              </Link>
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
          <ForecastTargetSalesTable />
        </KTCard>
      </ModalProvider>
    </>
  )
}

const ForecastTargetSalesListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Forecast & Target Sales Configuration</PageTitle>
            <ForecastTargetSalesListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default ForecastTargetSalesListWrapper
