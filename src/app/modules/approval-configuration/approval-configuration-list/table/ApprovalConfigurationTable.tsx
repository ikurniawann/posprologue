import {useMemo} from 'react'
import {useTable, ColumnInstance, Row} from 'react-table'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import { approvalConfigurationColumns } from './columns/_columns'
import { KTCardBody } from '@/_metronic/helpers'
import { ApprovalConfigurationListLoading } from '../components/loading/ApprovalConfigurationListLoading'
import { ApprovalConfigurationListPagination } from '../components/pagination/ApprovalConfigurationListPagination'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { ApprovalConfiguration } from '../../core/_models'

const ApprovalConfigurationTable = () => {
  const approvalConfigurations = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => approvalConfigurations, [approvalConfigurations])
  const columns = useMemo(() => approvalConfigurationColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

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
              {headers.map((column: ColumnInstance<ApprovalConfiguration>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ApprovalConfiguration>, i) => {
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
      <ApprovalConfigurationListPagination />
      {isLoading && <ApprovalConfigurationListLoading />}
    </KTCardBody>
  )
}

export {ApprovalConfigurationTable}
