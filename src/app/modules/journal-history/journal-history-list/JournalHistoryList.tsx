import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { JournalHistoryListFilter } from './components/header/JournalHistoryListFilter'
import { JournalHistorySearchComponent } from './components/header/JournalHistorySearchComponent'
import { journalHistoryColumns } from './table/columns/_columns'
import { JournalHistoryListToolbar } from './components/header/JournalHistoryListToolbar'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import JournalHistoryTable from './table/JournalHistoryTable'

const JournalHistoryListPage: FC = () => {
 
  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            <JournalHistorySearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<JournalHistoryListToolbar />}
              {/* {<JournalHistoryListFilter />} */}
              {/* end::Group actions */}
              {/* begin::Add user */}
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
          <JournalHistoryTable />
        </KTCard>
      </ModalProvider>
    </>
  )
}

const JournalHistoryListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Journal History</PageTitle>
            <JournalHistoryListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default JournalHistoryListWrapper
