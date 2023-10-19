import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { CmsListFilter } from './components/header/CmsListFilter'
import { CmsSearchComponent } from './components/header/CmsSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { CmsTable } from './table/CmsTable'

const CmsListPage: FC = () => {
 
  return (
    <>
      <ModalProvider>
        <div className='container'>
          <KTCard className='py-4'>
            <div className='card-header'>
              <CmsSearchComponent />
              {/* begin::Card toolbar */}
              <div className='card-toolbar'>
                {/* begin::Group actions */}
                {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
                {<CmsListFilter />}
                {/* end::Group actions */}
                {/* begin::Add user */}
                <Link to='/sales-marketing/cms/add' className='link-primary'>
                  <button type='button' className='btn btn-primary ms-5'>
                    <KTIcon iconName='plus' className='fs-2' />
                    Add CMS
                  </button>
                </Link>
                {/* end::Add user */}
              </div>
              {/* end::Card toolbar */}
            </div>
            <CmsTable/>
          </KTCard>
        </div>
      </ModalProvider>
    </>
  )
}

const CmsListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Content Management System (CMS)</PageTitle>
            <CmsListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default CmsListWrapper
