import { FC, useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { EmployeeListFilter } from './components/header/EmployeeListFilter'
import { EmployeeSearchComponent } from './components/header/EmployeeSearchComponent'
import { EmployeeListPagination } from './components/pagination/EmployeeListPagination'
import { IPegawai, IPegawaiDummyState } from './core/_models'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { employeeColumns } from './table/columns/_columns'
import { Link } from 'react-router-dom'
import { ListViewProvider, useListView } from './core/ListViewProvider'
import { QueryRequestProvider } from './core/QueryRequestProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { EmployeeTable } from './table/EmployeeTable'

const EmployeeListPage: FC = () => {

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <EmployeeSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<EmployeeListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/human-resource/employee/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Employee
                </button>
              </Link>
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
          <EmployeeTable/>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const EmployeeListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Employee</PageTitle>
            <EmployeeListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>

  )
}

export default EmployeeListWrapper
