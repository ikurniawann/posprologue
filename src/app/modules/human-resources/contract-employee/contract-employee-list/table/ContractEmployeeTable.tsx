import {FC, useLayoutEffect, useMemo} from 'react'
import {ColumnInstance, Row, useTable} from 'react-table'
import {OutletListPagination} from '../components/pagination/OutletListPagination'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import {contractEmployeeColumns} from './columns/_columns'
import {useQueryResponseData, useQueryResponseLoading} from '../../core/QueryResponseProvider'
import {ContractEmployee} from '../../core/_models'
import {QueryClient} from 'react-query'

const ContractEmployeeTable: FC = () => {
  const contractEmployees = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => contractEmployees, [contractEmployees])
  const columns = useMemo(() => contractEmployeeColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <div className={`card h-100 shadow-wit-2`}>
      {/* begin::Header */}
      <div className='card-header border-0'>
        <h3 className='card-title fw-bold text-dark'>List of Contracts</h3>
      </div>
      {/* end::Header */}
      {/* begin::Body */}
      <div className='card-body pt-2'>
        <div className='table-responsive'>
          <table
            id='kt_table_transaction_history'
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
            {...getTableProps()}
          >
            <thead>
              <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                {headers.map((column: ColumnInstance<ContractEmployee>) => (
                  <CustomHeaderColumn key={column.id} column={column} />
                ))}
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
              {rows.length > 0 ? (
                rows.map((row: Row<ContractEmployee>, i) => {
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
        <OutletListPagination />
      </div>
      {/* end::Body */}
    </div>
  )
}

export default ContractEmployeeTable
