import { KTCardBody } from '@/_metronic/helpers'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading, useQueryResponsePagination } from '../../../core/ExpiringContractQueryResponseProvider'
import { OutletContract } from '../../../core/_models'
import { ExpiringContractListPagination } from '../components/pagination/ExpiringContractListPagination'
import { CustomRow } from './columns/CustomRow'
import { expiringContractColumns } from './columns/_columns'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'

const ExpiringContractTable = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => expiringContractColumns, [])
  const {page, totalCount} = useQueryResponsePagination()
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable(
    {
      columns,
      data,
      initialState: {pageIndex: page - 1},
      manualPagination: true,
      pageCount: totalCount,
    },
    usePagination
  )

  return (
    <KTCardBody className='py-4 shadow-wit-2'>
      <div className='table-responsive'>
        <table
          id='kt_table_transaction_history'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<OutletContract>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<OutletContract>, i) => {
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
      <ExpiringContractListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export { ExpiringContractTable }

