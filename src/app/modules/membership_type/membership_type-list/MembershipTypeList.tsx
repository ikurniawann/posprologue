import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { MembershipTypeListFilter } from './components/header/MembershipTypeListFilter'
import { MembershipTypeSearchComponent } from './components/header/MembershipTypeSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { MembershipTypeTable } from './table/MembershipTypeTable'

const MembershipTypeListPage: FC = () => {

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header'>
          <MembershipTypeSearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {/* {<MembershipTypeListFilter />} */}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <Link to='/crm/membership-type/add' className='link-primary'>
              <button type='button' className='btn btn-primary ms-5'>
                <KTIcon iconName='plus' className='fs-2' />
                Add Membership Type
              </button>
            </Link>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <MembershipTypeTable />
      </KTCard>
    </>
  )
}

const MembershipTypeListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Membership Type List</PageTitle>
            <MembershipTypeListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default MembershipTypeListWrapper
