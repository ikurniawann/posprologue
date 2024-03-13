import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { RewardPointListFilter } from './components/header/RewardPointListFilter'
import { RewardPointSearchComponent } from './components/header/RewardPointSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { RewardPointTable } from './table/RewardPointTable'
import { KTCard, KTIcon } from '@/_metronic/helpers'
import { PageTitle } from '@/_metronic/layout/core'

const RewardPointListPage: FC = () => {

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header'>
          <RewardPointSearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {<RewardPointListFilter />}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <Link to='/crm/rule/reward-point/add' className='link-primary'>
              <button type='button' className='btn btn-primary ms-5'>
                <KTIcon iconName='plus' className='fs-2' />
                Add Reward Point
              </button>
            </Link>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <RewardPointTable />
      </KTCard>
    </>
  )
}

const RewardPointListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Reward Point List</PageTitle>
            <RewardPointListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default RewardPointListWrapper
