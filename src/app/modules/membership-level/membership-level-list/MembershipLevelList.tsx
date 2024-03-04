import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { MembershipLevelListFilter } from './components/header/MembershipLevelListFilter'
import { MembershipLevelSearchComponent } from './components/header/MembershipLevelSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { MembershipLevelTable } from './table/MembershipLevelTable'

const MembershipListPage: FC = () => {

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header'>
          <MembershipLevelSearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {/* {<MembershipLevelListFilter />} */}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <Link to='/crm/membership-level/add' className='link-primary'>
              <button type='button' className='btn btn-primary ms-5'>
                <KTIcon iconName='plus' className='fs-2' />
                Add Membership Level
              </button>
            </Link>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <MembershipLevelTable />
      </KTCard>
    </>
  )
}

const MembershipLevelListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Membership Level</PageTitle>
            <MembershipListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default MembershipLevelListWrapper
