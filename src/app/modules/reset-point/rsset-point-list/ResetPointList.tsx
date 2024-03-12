import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ResetPointListFilter } from './components/header/ResetPointListFilter'
import { ResetPointSearchComponent } from './components/header/ResetPointSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { ResetPointTable } from './table/ResetPointTable'

const ResetPointListPage: FC = () => {

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header'>
          <ResetPointSearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {/* {<ResetPointListFilter />} */}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <Link to='/crm/rule/reset-point/add' className='link-primary'>
              <button type='button' className='btn btn-primary ms-5'>
                <KTIcon iconName='plus' className='fs-2' />
                Add Reset Point
              </button>
            </Link>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <ResetPointTable />
      </KTCard>
    </>
  )
}

const ResetPointListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Reset Point</PageTitle>
            <ResetPointListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default ResetPointListWrapper
