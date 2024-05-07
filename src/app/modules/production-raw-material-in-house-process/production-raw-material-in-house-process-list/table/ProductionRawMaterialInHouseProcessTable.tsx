import {useMemo} from 'react'
import {ColumnInstance, Row, usePagination, useTable} from 'react-table'
// import {
//   useQueryResponseData,
//   useQueryResponseLoading,
//   useQueryResponsePagination,
// } from '../../core/QueryResponseProvider'
import {KTCardBody} from '@/_metronic/helpers'
import {CustomHeaderColumn} from '@/components/table/CustomHeaderColumn'
import {CustomRow} from '@/components/table/CustomRow'
import {ProductionRawMaterialInHouseProcess} from '../../core/_models'
import {ProductionRawMaterialInHouseProcessListPagination} from '../components/pagination/ProductionRawMaterialInHouseProcessListPagination'
import {productionRawMaterialInHouseProcessColumns} from './columns/_columns'
import {productionRawMaterialInHouseDummy} from '../../core/_dummy'

const ProductionRawMaterialInHouseProcessTable = () => {
  //   const products = useQueryResponseData()
  //   const isLoading = useQueryResponseLoading()
  //   const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => productionRawMaterialInHouseDummy, [])
  const columns = useMemo(() => productionRawMaterialInHouseProcessColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable(
    {
      columns,
      data,
      initialState: {pageIndex: 1 - 1},
      manualPagination: true,
      pageCount: 1,
    },
    usePagination
  )

  console.log(rows)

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
              {headers.map((column: ColumnInstance<ProductionRawMaterialInHouseProcess>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ProductionRawMaterialInHouseProcess>, i) => {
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
      <ProductionRawMaterialInHouseProcessListPagination />
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export {ProductionRawMaterialInHouseProcessTable}
