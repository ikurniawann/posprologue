import { FC } from 'react'
import { Link } from 'react-router-dom'
import { KTCard, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { ApprovalConfigurationListFilter } from './components/header/ApprovalConfigurationListFilter'
import { ApprovalConfigurationSearchComponent } from './components/header/ApprovalConfigurationSearchComponent'
import { ApprovalConfigurationTable } from './table/ApprovalConfigurationTable'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'

const ApprovalConfigurationListPage: FC = () => {

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            <ApprovalConfigurationSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<ApprovalConfigurationListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/apps/user-management/approval-configuration/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Approval Configuration
                </button>
              </Link>
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
          <ApprovalConfigurationTable />
        </KTCard>
      </ModalProvider>
    </>
  )
}

const ApprovalConfigurationListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Approval Configuration</PageTitle>
            <ApprovalConfigurationListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default ApprovalConfigurationListWrapper
