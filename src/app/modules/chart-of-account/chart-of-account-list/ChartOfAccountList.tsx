import { FC } from 'react'
import { Link } from 'react-router-dom'
import { KTCard, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { ChartOfAccountListFilter } from './components/header/ChartOfAccountListFilter'
import { ChartOfAccountSearchComponent } from './components/header/ChartOfAccountSearchComponent'
import { ChartofAccountTable } from './table/ChartOfAccountTable'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'

const ChartOfAccountListPage: FC = () => {

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            <ChartOfAccountSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<ChartOfAccountListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/finance-of-accounting/chart-of-account/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Account
                </button>
              </Link>
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
          <ChartofAccountTable />
        </KTCard>
      </ModalProvider>
    </>
  )
}

const ChartOfAccountListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Chart Of Account</PageTitle>
            <ChartOfAccountListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default ChartOfAccountListWrapper
