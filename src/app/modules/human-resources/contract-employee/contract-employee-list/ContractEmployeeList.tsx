import {FC} from 'react'
import {Link} from 'react-router-dom'
import {KTCard, KTIcon} from '../../../../../_metronic/helpers'
import {PageTitle} from '../../../../../_metronic/layout/core'
import {ModalProvider} from '../../../order/core/_ModalProvider'
import {ContractEmployeeListFilter} from './components/header/ContractEmployeeListFilter'
import {CustomerSearchComponent} from './components/header/CustomerSearchComponent'
import ContractEmployeeTable from './table/ContractEmployeeTable'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryRequestProvider as ExprQueryRequestProvider} from '../../contract-employee/expiring_contract-list/core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import ExpiringContractListWrapper from '../expiring_contract-list/ExpiringContractList'

const ContractEmployeeListPage: FC = () => {
  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header border-0'>
          <CustomerSearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {<ContractEmployeeListFilter />}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <Link to='/human-resources/contract-employee/add' className='link-primary'>
              <button type='button' className='btn btn-primary ms-5'>
                <KTIcon iconName='plus' className='fs-2' />
                Add Contract Employee
              </button>
            </Link>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
      </KTCard>
      <div className='row py-5'>
        <div className='col-md-4'>
          <ExpiringContractListWrapper />
        </div>
        <div className='col-md-8'>
          <ContractEmployeeTable />
        </div>
      </div>
    </>
  )
}

const ContractEmployeeListWrapper: FC = () => {
  return (
    <>
      <ExprQueryRequestProvider>
        <QueryRequestProvider>
          <QueryResponseProvider>
            <ListViewProvider>
              <PageTitle breadcrumbs={[]}>Contract Employee</PageTitle>
              <ContractEmployeeListPage />
            </ListViewProvider>
          </QueryResponseProvider>
        </QueryRequestProvider>
      </ExprQueryRequestProvider>
    </>
  )
}

export default ContractEmployeeListWrapper
