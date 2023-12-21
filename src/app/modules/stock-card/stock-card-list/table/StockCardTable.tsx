import { KTCardBody } from '@/_metronic/helpers'
import { useMemo } from 'react'
import { useTable, ColumnInstance, Row } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { StockCard } from '../../core/_models'
import { StockCardListLoading } from '../components/loading/StockCardListLoading'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { stockCardColumns } from './columns/_columns'

const StockCardTable = () => {
  const stockCards = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => stockCards, [stockCards])
  const columns = useMemo(() => stockCardColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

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
              {headers.map((column: ColumnInstance<StockCard>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<StockCard>, i) => {
                prepareRow(row)
                return <>
                  <CustomRow row={row} key={`row-${i}-${row.id}`} />
                </>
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
      {isLoading && <StockCardListLoading />}
    </KTCardBody>
  )
}

export { StockCardTable }
