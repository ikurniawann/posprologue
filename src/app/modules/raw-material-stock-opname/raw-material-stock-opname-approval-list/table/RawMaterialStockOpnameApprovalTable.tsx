import {useEffect, useMemo} from 'react'
import {useTable, ColumnInstance, Row, usePagination} from 'react-table'
import {RawMaterialStockOpname} from '../../core/_models'
import {RawMaterialStockOpnameApprovalListPagination} from '../components/pagination/RawMaterialStockOpnameApprovalListPagination'
import {rawMaterialStockOpnameApprovalColumns} from './columns/_columns'
import {CustomRow} from './columns/CustomRow'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {KTCardBody} from '@/_metronic/helpers'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '@/app/modules/approval-user/core/QueryResponseProvider'
import {initialFilterApprovalLogUser} from '@/app/modules/approval-user/core/_models'
import {useQueryRequest} from '@/app/modules/approval-user/core/QueryRequestProvider'

const RawMaterialStockOpnameApprovalTable = () => {
  const listApproval = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  // const {updateState} = useQueryRequest()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => listApproval, [listApproval])
  const columns = useMemo(() => rawMaterialStockOpnameApprovalColumns, [])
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

  // useEffect(() => {
  //   updateState({
  //     filter:{
  //       ...initialFilterApprovalLogUser.filter,
  //       set_activity_type: true,
  //       activity_type: "Raw Material - Stock Opname"
  //     }
  //   })
  // }, [])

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
              {headers.map((column: ColumnInstance<RawMaterialStockOpname>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<RawMaterialStockOpname>, i) => {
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
      <RawMaterialStockOpnameApprovalListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export {RawMaterialStockOpnameApprovalTable}
