import { KTCardBody } from '@/_metronic/helpers'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { useMemo } from 'react'
import { ColumnInstance, Row, usePagination, useTable } from 'react-table'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import { ProductCategory } from '../../core/_models'
import { RawMaterialSupplierListPagination } from '../components/pagination/RawMaterialSupplierListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { rawMaterialSupplierColumns } from './columns/_columns'

const RawMaterialSupplierTable = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => rawMaterialSupplierColumns, [])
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

  return (
    <KTCardBody className='py-4 shadow-wit-2'>
      <div className='table-responsive'>
        <table
          id='kt_table_users'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<ProductCategory>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ProductCategory>, i) => {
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
      <RawMaterialSupplierListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export { RawMaterialSupplierTable }

