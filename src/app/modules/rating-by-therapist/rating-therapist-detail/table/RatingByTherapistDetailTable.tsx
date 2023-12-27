import {useMemo} from 'react'
import {ColumnInstance, Row, useTable} from 'react-table'
// import {useQueryResponseData, useQueryResponseLoading} from '../../core/QueryResponseProvider'
// import {RawMaterialListPagination} from '../components/pagination/RawMaterialListPagination'
// import {rawMaterialColumns} from './columns/_columns'
import {KTCardBody} from '@/_metronic/helpers'
import {useQueryResponseData, useQueryResponseLoading} from '../../core/DetailResponseProvider'
import {Rating} from '@/app/modules/rating-by-order/core/_models'
import {CustomHeaderColumn} from '@/app/modules/rating-by-order/rating-by-order-list/table/columns/CustomHeaderColumn'
import {CustomRow} from '@/app/modules/rating-by-order/rating-by-order-list/table/columns/CustomRow'
import {ratingByOrderColumns} from '@/app/modules/rating-by-order/rating-by-order-list/table/columns/_columns'

const RatingByTherapistDetailTable = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => ratingByOrderColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_purchase_order'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<Rating>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<Rating>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={10}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* <RawMaterialListPagination /> */}
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export {RatingByTherapistDetailTable}
