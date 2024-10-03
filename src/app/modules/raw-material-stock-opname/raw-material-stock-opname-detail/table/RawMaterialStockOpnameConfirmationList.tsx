import {useEffect, useMemo} from 'react'
import {useTable, ColumnInstance, Row, usePagination} from 'react-table'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import {RawMaterialStockOpname, RawMaterialStockOpnameDetail} from '../../core/_models'
import {
  rawMaterialStockOpnameConfirmationColumns,
  rawMaterialStockOpnameViewColumns,
} from './columns/_columns'
import {CustomRow} from './columns/CustomRow'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {KTCardBody} from '@/_metronic/helpers'
import {useStockOpnameDetail} from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'

const RawMaterialStockOpnameConfirmationList = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {stockOpnameData, stockOpnameDataConfirm, readOnly} = useStockOpnameDetail()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => {
    if (readOnly) {
      return stockOpnameData || []
    }

    return stockOpnameDataConfirm
  }, [stockOpnameData]) as RawMaterialStockOpnameDetail[]
  const columns = useMemo(
    () =>
      readOnly ? rawMaterialStockOpnameViewColumns : rawMaterialStockOpnameConfirmationColumns,
    []
  )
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

  console.log({stockOpnameData})

  return (
    <div className='card card-flush py-4'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card-header'>
          <div className='d-flex w-100 justify-content-between align-items-center'>
            <div className='card-title'>
              <h2>Stock Opname Confirmation</h2>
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

export {RawMaterialStockOpnameConfirmationList}
