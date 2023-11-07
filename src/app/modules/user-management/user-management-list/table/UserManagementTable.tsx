import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { AttendanceReport } from '@/app/modules/human-resources/attendance/core/_models'
import { useEffect, useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
import { KTCardBody } from '../../../../../_metronic/helpers'
import { UserManagementListPagination } from '../components/pagination/UserManagementListPagination'
import { useQueryResponseData, useQueryResponseLoading, useQueryResponsePagination } from '../core/QueryResponseProvider'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { usersColumns } from './columns/_columns'
import { useQueryRequest } from '../core/QueryRequestProvider'

const UserManagementTable = () => {
  const {updateState, state} = useQueryRequest()
  const datas = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => datas, [datas])
  const columns = useMemo(() => usersColumns, [])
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
  const currentDate = new Date()

  useEffect(() => {
    updateState({
      filter: {
        ...state.filter,
        months: [Number(currentDate.getMonth() + 1)],
        years: [Number(currentDate.getFullYear())],
        brand_name: ['Alaya']
      },
      ...updateState,
    })
  }, [])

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
              {headers.map((column: ColumnInstance<AttendanceReport>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<AttendanceReport>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={9}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <UserManagementListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export { UserManagementTable }

