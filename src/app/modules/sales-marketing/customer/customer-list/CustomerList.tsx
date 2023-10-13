import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { CustomerListFilter } from './components/header/CustomerListFilter'
import { CustomerSearchComponent } from './components/header/CustomerSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { CustomerTable } from './table/CustomerTable'

const CustomerListPage: FC = () => {
 
  return (
    <>
      <ModalProvider>
        <div className='container'>
          <KTCard className='py-4'>
            <div className='card-header'>
              <CustomerSearchComponent />
              {/* begin::Card toolbar */}
              <div className='card-toolbar'>
                {/* begin::Group actions */}
                {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
                {<CustomerListFilter />}
                {/* end::Group actions */}
                {/* begin::Add user */}
                <Link to='/sales-marketing/customer/customer-list/add' className='link-primary'>
                  <button type='button' className='btn btn-primary ms-5'>
                    <KTIcon iconName='plus' className='fs-2' />
                    Add Customer
                  </button>
                </Link>
                {/* end::Add user */}
              </div>
              {/* end::Card toolbar */}
            </div>
            <CustomerTable/>
          </KTCard>
        </div>
      </ModalProvider>
    </>
  )
}

const CustomerListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Customer</PageTitle>
            <CustomerListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default CustomerListWrapper
