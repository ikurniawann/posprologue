import {useEffect, useMemo} from 'react'
import {useTable, ColumnInstance, Row, usePagination} from 'react-table'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import {RawMaterialStock, initialFilter} from '../../core/_models'
import {RawMaterialStockListPagination} from '../components/pagination/RawMaterialStockListPagination'
import {rawMaterialStockColumns} from './columns/_columns'
import {CustomRow} from './columns/CustomRow'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {KTCardBody} from '@/_metronic/helpers'
import {useAuth} from '@/app/modules/auth'
import {useQueryRequest} from '../../core/QueryRequestProvider'

const RawMaterialStockTable = () => {
  const rawMaterialStocks = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {page, totalCount} = useQueryResponsePagination()
  const {updateState} = useQueryRequest()

  const data = useMemo(() => rawMaterialStocks, [rawMaterialStocks])
  const columns = useMemo(() => rawMaterialStockColumns, [])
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
  // const {currentUser} = useAuth()

  // useEffect(() => {

  //   const outlet_id = currentUser?.detail_data?.outlet?.outlet_id;

  //   if(!outlet_id){

  //   }

  //   updateState({filter: {...initialFilter.filter, outlet_id: outlet_id}, ...updateState})

  // }, [currentUser?.detail_data?.outlet?.outlet_id, updateState])

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive no-padding-table'>
        <table
          id='kt_table_users'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<RawMaterialStock>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<RawMaterialStock>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={7} className='py-4'>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <RawMaterialStockListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export {RawMaterialStockTable}
