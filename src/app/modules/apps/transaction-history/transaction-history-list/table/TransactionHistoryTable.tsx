import {useMemo, useState} from 'react'
import {useTable, ColumnInstance, Row} from 'react-table'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import {useQueryResponseData, useQueryResponseLoading} from '../core/QueryResponseProvider'
import {usersColumns} from './columns/_columns'
import {ITransactionHistoryDummyState, User} from '../core/_models'
import {TransactionHistoryListLoading} from '../components/loading/TransactionHistoryListLoading'
import {TransactionHistoryListPagination} from '../components/pagination/TransactionHistoryListPagination'
import {KTCardBody} from '../../../../../../_metronic/helpers'

const TransactionHistoryTable = () => {
  const users = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  // const data = useMemo(() => users, [users])
  const data = useMemo(() => ITransactionHistoryDummyState, [ITransactionHistoryDummyState])
  const columns = useMemo(() => usersColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })
  const [transactionHistoryDummy, setTransactionHistoryDummy] = useState(
		ITransactionHistoryDummyState,
	);

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_transaction_history'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<User>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-gray-600 fw-bold' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<User>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={12}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TransactionHistoryListPagination />
      {isLoading && <TransactionHistoryListLoading />}
    </KTCardBody>
  )
}

export {TransactionHistoryTable}
