import { useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
// import {useQueryResponseData, useQueryResponseLoading} from '../../core/QueryResponseProvider'
// import {RawMaterialListPagination} from '../components/pagination/RawMaterialListPagination'
// import {rawMaterialColumns} from './columns/_columns'
import { KTCardBody } from '@/_metronic/helpers'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import { StoreRequest } from '../../core/_models'
import { StoreRequestApprovalListPagination } from '../components/pagination/StoreRequestApprovalListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { storeRequestApprovalColumns } from './columns/_columns'

const StoreRequestApprovalTable = () => {
  const orders = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => orders, [orders])
  const columns = useMemo(() => storeRequestApprovalColumns, [])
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
          id='kt_table_purchase_order'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<StoreRequest>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<StoreRequest>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={headers.length}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <StoreRequestApprovalListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export { StoreRequestApprovalTable }

