import {useMemo} from 'react'
import {useTable, ColumnInstance, Row} from 'react-table'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import { KTCardBody } from '@/_metronic/helpers'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { ChartofAccount } from '../../core/_models'
import { chartofAccountColumns } from './columns/_columns'
import { ChartOfAccountListPagination } from '../components/pagination/ChartOfAccountListPagination'
import { ChartofAccountListLoading } from '../components/loading/ChartofAccountListLoading'

const ChartofAccountTable = () => {
  const chartofAccounts = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => chartofAccounts, [chartofAccounts])
  const columns = useMemo(() => chartofAccountColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_chartofAccounts'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<ChartofAccount>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ChartofAccount>, i) => {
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
      <ChartOfAccountListPagination />
      {isLoading && <ChartofAccountListLoading />}
    </KTCardBody>
  )
}

export {ChartofAccountTable}
