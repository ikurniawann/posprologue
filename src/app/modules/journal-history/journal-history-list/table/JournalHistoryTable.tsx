import { FC, useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { journalHistoryColumns } from './../table/columns/_columns'
import { JournalHistory } from '../../core/_models'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { KTCardBody } from '@/_metronic/helpers'
import { JournalHistoryListPagination } from '../components/pagination/JournalHistoryListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { JournalHistoryListLoading } from '../components/loading/JournalHistoryListLoading'

const JournalHistoryTable: FC = () => {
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
       <KTCardBody className='py-4'>
            <div className='table-responsive'>
              <table
                id='kt_table_journal_history'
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
    </>
  )
}

export default JournalHistoryTable

