import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { VoucherCategoryListFilter } from './components/header/VoucherCategoryListFilter'
import { VoucherCategorySearchComponent } from './components/header/VoucherCategorySearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { VoucherCategoryTable } from './table/VoucherCategoryTable'

const VoucherCategoryListPage: FC = () => {

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header'>
          <VoucherCategorySearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {/* {<VoucherCategoryListFilter />} */}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <Link to='/crm/voucher/category/add' className='link-primary'>
              <button type='button' className='btn btn-primary ms-5'>
                <KTIcon iconName='plus' className='fs-2' />
                Add Category Voucher
              </button>
            </Link>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <VoucherCategoryTable />
      </KTCard>
    </>
  )
}

const VoucherCategoryListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Category Voucher List</PageTitle>
            <VoucherCategoryListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default VoucherCategoryListWrapper
