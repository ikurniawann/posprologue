import { FC, useMemo } from 'react'
import { useTable, ColumnInstance, Row } from 'react-table'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { transactionItemColumns } from './columns/_columns'
import { KTCardBody } from '@/_metronic/helpers'
import { TransactionDetail, TransactionItem } from '../../closing-shift-history-list/core/_models'

type Props = {
  transactionDetail: TransactionDetail
}

const ClosingShiftHistoryItemTable: FC<Props> = ({ transactionDetail }) => {
  const users = transactionDetail?.transaction_item!
  // const isLoading = useQueryResponseLoading()
  const data = useMemo(() => users, [users])
  const columns = useMemo(() => transactionItemColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })
  return (
    <div className='table-responsive'>
      <table
        id='kt_table_users'
        className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
        {...getTableProps()}
      >
        <thead>
          <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
            {headers.map((column: ColumnInstance<TransactionItem>) => (
              <CustomHeaderColumn key={column.id} column={column} />
            ))}
          </tr>
        </thead>
        <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
          {rows.length > 0 ? (
            rows.map((row: Row<TransactionItem>, i) => {
              prepareRow(row)
              return <CustomRow row={row} key={`row-${i}-${row.id}`} />
            })
          ) : (
            <tr>
              <td colSpan={7}>
                <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                  No matching records found
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export { ClosingShiftHistoryItemTable }
