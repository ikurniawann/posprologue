import { useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
// import {
//   useQueryResponseData,
//   useQueryResponseLoading,
//   useQueryResponsePagination,
// } from '../../core/QueryResponseProvider'
import { KTCardBody, QUERIES } from '@/_metronic/helpers'
import { CustomHeaderColumn } from '@/components/table/CustomHeaderColumn'
import { CustomRow } from '@/components/table/CustomRow'
import { ProductionRawMaterialInHouseListPagination } from '../components/pagination/ProductionRawMaterialInHouseListPagination'
import { productionRawMaterialInHouseColumns } from './columns/_columns'
import { useQuery } from 'react-query'
import { useProductionRawMaterialInHouseRequest } from '../../core/_store'
import { getProductionInHouseRawMaterialList } from '../../core/_request'

const ProductionRawMaterialInHouseTable = () => {
  //   const products = useQueryResponseData()
  const { state } = useProductionRawMaterialInHouseRequest()
  console.log({ state })
  const { data: productionData, isLoading } = useQuery(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE}-${JSON.stringify(state)}`,
    () => {
      return getProductionInHouseRawMaterialList(state)
    },
    { keepPreviousData: true }
  )
  //   const isLoading = useQueryResponseLoading()
  //   const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => productionData?.response?.data || [], [productionData])
  const columns = useMemo(() => productionRawMaterialInHouseColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 1 - 1 },
      manualPagination: true,
      pageCount: 1,
    },
    usePagination
  )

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
              {headers.map((column: ColumnInstance<ProductionRawMaterialInHouse>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ProductionRawMaterialInHouse>, i) => {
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
      <ProductionRawMaterialInHouseListPagination />
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export { ProductionRawMaterialInHouseTable }
