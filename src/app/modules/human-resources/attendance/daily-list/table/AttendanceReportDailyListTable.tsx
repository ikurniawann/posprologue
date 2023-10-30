import { KTCardBody } from '@/_metronic/helpers'
import { useAuth } from '@/app/modules/auth'
import { useEffect, useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
import { useDailyQueryRequest } from '../../core/QueryRequestProvider'
import {
  useDailyQueryResponseData,
  useDailyQueryResponseLoading,
  useDailyQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import { AttendanceReport, initialFilterAttendanceReportDaily } from '../../core/_models'
import { AttendanceReportListPagination } from '../components/pagination/AttendanceReportListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { attendanceReportColumns } from './columns/_columns'

const AttendanceReportDailyTable = () => {
  const {updateState} = useDailyQueryRequest()
  const {currentUser} = useAuth()
  const products = useDailyQueryResponseData()
  const isLoading = useDailyQueryResponseLoading()
  const {page, totalCount} = useDailyQueryResponsePagination()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => attendanceReportColumns, [])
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
        ...initialFilterAttendanceReportDaily.filter,
        brand_name: currentUser?.detail_data?.outlet?.brand_name
          ? [currentUser?.detail_data?.outlet?.brand_name]
          : ['Alaya'],
        set_months: true,
        months: [currentDate.getMonth() + 1],
        set_years: true,
        years: [currentDate.getFullYear()],
      },
      ...updateState,
    })
  }, [])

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
      <AttendanceReportListPagination />
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export { AttendanceReportDailyTable }

