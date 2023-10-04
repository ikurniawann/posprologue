import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { CustomerListFilter } from './components/header/CustomerListFilter'
import { CustomerSearchComponent } from './components/header/CustomerSearchComponent'
import { OutletListPagination } from './components/pagination/OutletListPagination'
import { IContractEmployee, IContractEmployeeDummyState } from './core/_models'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { outletColumns } from './table/columns/_columns'
import ContractEmployeeTable from './table/ContractEmployeeTable'
import { ExpiringContract } from './components/expiring_contract/ExpiringContract'

const ContractEmployeeListPage: FC = () => {
  const columns = useMemo(() => outletColumns, [])
  const { getTableBodyProps, getTableProps, headers, rows, prepareRow } = useTable({
    columns,
    data: IContractEmployeeDummyState,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <CustomerSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<CustomerListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/human-resource/contract-employee/add' className='link-primary'>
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
              <ExpiringContract />
            </div>
            <div className='col-md-8'>
              <ContractEmployeeTable />
            </div>
          </div>
      </ModalProvider>
    </>
  )
}

const ContractEmployeeListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Contract Employee</PageTitle>
      <ContractEmployeeListPage />
    </>
  )
}

export default ContractEmployeeListWrapper
