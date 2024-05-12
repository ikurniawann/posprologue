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
import {BmoRawMaterial} from '../../core/_models'
import {bmoRawMaterialColumns} from './columns/_columns'
import {bmoRawMaterialDummy} from '../../core/_dummy'
import {BmoRawMaterialListPagination} from '../components/pagination/BmoRawMaterialListPagination'

const BmoRawMaterialTable = () => {
  //   const products = useQueryResponseData()
  //   const isLoading = useQueryResponseLoading()
  //   const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => bmoRawMaterialDummy, [])
  const columns = useMemo(() => bmoRawMaterialColumns, [])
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
              {headers.map((column: ColumnInstance<BmoRawMaterial>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<BmoRawMaterial>, i) => {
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
      <BmoRawMaterialListPagination />
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export {BmoRawMaterialTable}
