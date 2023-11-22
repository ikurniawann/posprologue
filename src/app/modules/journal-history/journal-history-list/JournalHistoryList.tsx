import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { JournalHistoryListFilter } from './components/header/JournalHistoryListFilter'
import { JournalHistorySearchComponent } from './components/header/JournalHistorySearchComponent'
import { JournalHistoryListPagination } from './components/pagination/JournalHistoryListPagination'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { journalHistoryColumns } from './table/columns/_columns'
import { JournalHistoryListToolbar } from './components/header/JournalHistoryListToolbar'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { JournalHistoryListLoading } from './components/loading/JournalHistoryListLoading'
import { JournalHistory } from '../core/_models'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'

const JournalHistoryListPage: FC = () => {
  // const columns = useMemo(() => outletColumns, [])
  // const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
  //   columns,
  //   data: JournalHistoryDummyState,
  // })
  const users = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => users, [users])
  const columns = useMemo(() => journalHistoryColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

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
          <KTCardBody className='py-4'>
            <div className='table-responsive'>
              <table
                id='kt_table_transaction_history'
                className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                {...getTableProps()}
              >
                <thead>
                  <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                    {headers.map((column: ColumnInstance<JournalHistory>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </tr>
                </thead>
                <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    rows.map((row: Row<JournalHistory>, i) => {
                      prepareRow(row)
                      return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                    })
                  ) : (
                    <tr>
                      <td colSpan={8}>
                        <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                          No matching records found
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <JournalHistoryListPagination />
            {isLoading && <JournalHistoryListLoading />}
          </KTCardBody>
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
