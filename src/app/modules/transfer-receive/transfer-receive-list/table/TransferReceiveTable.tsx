import { KTCardBody } from '@/_metronic/helpers'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { useAuth } from '@/app/modules/auth'
import { useEffect, useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
import { useQueryRequest } from '../../core/QueryRequestProvider'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import { Transfer, initialFilter } from '../../core/_models'
import { TransferListPagination } from '../components/pagination/TransferListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { transferColumns } from './columns/_columns'

const TransferReceiveTable = () => {
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => transferColumns, [])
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

  useEffect(() => {
    updateState({
      filter: {
        ...initialFilter.filter,
        outlet_destination_guid: currentUser?.detail_data?.outlet?.outlet_id
          ? currentUser?.detail_data?.outlet?.outlet_id
          : '',
        set_outlet_destination_guid: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
      },
      ...updateState,
    })
  }, [])

  return (
    <KTCardBody className='py-4 shadow-wit-2'>
      <div className='table-responsive'>
        <table
          id='kt_table_users'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<Transfer>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<Transfer>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={10}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TransferListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export { TransferReceiveTable }

