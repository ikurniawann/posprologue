import { KTCardBody } from '@/_metronic/helpers'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading, useQueryResponsePagination } from '../../core/QueryResponseProvider'
import { Outlet } from '../../core/_models'
import { OutletListPagination } from '../components/pagination/OutletListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { outletColumns } from './columns/_columns'

const OutletTable = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => outletColumns, [])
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
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_transaction_history'
          className='table align-middle table-row-bordered table-hover fs-6 gy-4 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start table-active text-muted fw-bold fs-7 text-uppercase'>
              {headers.map((column: ColumnInstance<Outlet>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<Outlet>, i) => {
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
      <div className='mt-4'>
        <OutletListPagination />
      </div>
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export { OutletTable }

