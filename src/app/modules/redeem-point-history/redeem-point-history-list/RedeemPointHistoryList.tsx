import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { RedeemPointHistoryListFilter } from './components/header/RedeemPointHistoryListFilter'
import { RedeemPointHistorySearchComponent } from './components/header/RedeemPointHistorySearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { RedeemPointHistoryTable } from './table/RedeemPointHistoryTable'

const RedeemPointHistoryListPage: FC = () => {

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header'>
          <RedeemPointHistorySearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {<RedeemPointHistoryListFilter />}
            {/* end::Group actions */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <RedeemPointHistoryTable />
      </KTCard>
    </>
  )
}

const RedeemPointHistoryListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Redeem Point History List</PageTitle>
            <RedeemPointHistoryListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default RedeemPointHistoryListWrapper
