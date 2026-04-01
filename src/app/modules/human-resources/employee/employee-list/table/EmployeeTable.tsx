import {useMemo} from 'react'
import {useTable, ColumnInstance, Row} from 'react-table'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import { employeeColumns } from './columns/_columns'
import { KTCardBody } from '@/_metronic/helpers'
import { EmployeeListLoading } from '../components/loading/EmployeeListLoading'
import { EmployeeListPagination } from '../components/pagination/EmployeeListPagination'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { Employee } from '../../core/_models'

const EmployeeTable = () => {
  const users = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => users, [users])
  const columns = useMemo(() => employeeColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_users'
          className='table align-middle table-row-bordered table-hover fs-6 gy-4 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start table-active text-muted fw-bold fs-7 text-uppercase'>
              {headers.map((column: ColumnInstance<Employee>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<Employee>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={6}>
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
        <EmployeeListPagination />
      </div>
      {isLoading && <EmployeeListLoading />}
    </KTCardBody>
  )
}

export {EmployeeTable}
