import {KTCardBody} from '@/_metronic/helpers'
import React, {useMemo} from 'react'
import {ColumnInstance, Row, useTable, usePagination} from 'react-table'
import {OrderListPagination} from '../components/OrderListPagination'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../core/QueryResponseProvider'
import {BookingOrder} from '../core/_models'
import {CustomHeaderColumn} from './columns/CustomHeaderColumns'
import {CustomRow} from './columns/CustomRow'
import {orderListColumns} from './columns/_columns'

const OrderTable = () => {
  const orders = useQueryResponseData()
  const {page, totalCount} = useQueryResponsePagination()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => orders, [orders])
  const columns = useMemo(() => orderListColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable(
    {
      columns,
      data,
      initialState: {pageIndex: page - 1}, // Pass our hoisted table state
      manualPagination: true, // Tell the usePagination
      // hook that we'll handle our own data fetching
      // This means we'll also have to provide our own
      // pageCount.
      pageCount: totalCount,
    },
    usePagination
  )
  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_users'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<BookingOrder>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<BookingOrder>, i) => {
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
      <OrderListPagination />
      {/* <EmployeeListPagination /> */}
      {/* {isLoading && <EmployeeListLoading />} */}
    </KTCardBody>
  )
}

export {OrderTable}
