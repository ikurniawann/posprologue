import {useEffect, useMemo} from 'react'
import {useTable, ColumnInstance, Row, usePagination} from 'react-table'
import {RawMaterialStockOpname} from '../../core/_models'
import {rawMaterialStockOpnameDetailColumns} from './columns/_columns'
import {CustomRow} from './columns/CustomRow'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {KTCardBody} from '@/_metronic/helpers'
import { useAuth } from '@/app/modules/auth'
import { useQueryRequest } from '@/app/modules/raw-material-stock/core/QueryRequestProvider'
import { initialFilter } from '@/app/modules/raw-material-stock/core/_models'
import { useQueryResponseData, useQueryResponseLoading, useQueryResponsePagination } from '@/app/modules/raw-material-stock/core/QueryResponseProvider'
import { useStockOpnameDetail } from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'

const RawMaterialStockOpnameDetailList = () => {
  const { auth } = useAuth()
  const {updateState} = useQueryRequest()
  const {updateStockOpnameDetail} = useStockOpnameDetail()
  const outletId = auth?.employee_detail?.outlet?.outlet_id

  useEffect(() => {
    const outletId = (auth as any)?.detail_data?.outlet?.guid

    if (outletId) {
      updateState({
        filter:{
          ...initialFilter.filter,
          outlet_id: outletId
        }
      })
    }
  }, [])

  const details = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => details, [details])
  const columns = useMemo(() => rawMaterialStockOpnameDetailColumns, [])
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
  //   updateStockOpnameDetail()
  // }, [data])

  return (
    <div className='card card-flush py-4'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card-header'>
          <div className='d-flex w-100 justify-content-between align-items-center'>
            <div className='card-title'>
              <h2>Detail</h2>
            </div>
          </div>
        </div>
        <div className='card-body'>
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
        </div>
      </div>
      {isLoading && <TableLoading />}
    </div>
  )
}

export {RawMaterialStockOpnameDetailList}
