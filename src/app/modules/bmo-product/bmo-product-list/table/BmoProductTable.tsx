import {useMemo} from 'react'
import {ColumnInstance, Row, usePagination, useTable} from 'react-table'
// import {
//   useQueryResponseData,
//   useQueryResponseLoading,
//   useQueryResponsePagination,
// } from '../../core/QueryResponseProvider'
import {KTCardBody, QUERIES} from '@/_metronic/helpers'
import {CustomHeaderColumn} from '@/components/table/CustomHeaderColumn'
import {CustomRow} from '@/components/table/CustomRow'
import {BmoProduct} from '../../core/_models'
import {bmoRawMaterialColumns} from './columns/_columns'
import {BmoProductListPagination} from '../components/pagination/BmoProductListPagination'
import {useProductBomRequest} from '../../core/_store'
import {useQuery} from 'react-query'
import {getBomProductList} from '../../core/_request'
import {useSearchParams} from 'react-router-dom'
import {useAuth} from '@/app/modules/auth'

const BmoProductTable = () => {
  //   const products = useQueryResponseData()
  //   const isLoading = useQueryResponseLoading()
  //   const {page, totalCount} = useQueryResponsePagination()
  const {currentUser} = useAuth()
  const [param] = useSearchParams()

  const page = useMemo(() => {
    return Number(param.get('page')) || 1
  }, [param])

  const {state} = useProductBomRequest()
  const {data: productData, isLoading} = useQuery(
    `${QUERIES.PRODUCT_BOM_LIST}-${JSON.stringify(state)}-${page}-${currentUser}`,
    () => {
      return getBomProductList({
        ...state,
        filter: {
          ...state.filter,
          set_oulet_id: Boolean(currentUser?.detail_data?.outlet?.guid),
          outlet_id: currentUser?.detail_data?.outlet?.guid,
        },
        page: page || 1,
      })
    },
    {keepPreviousData: true, enabled: Boolean(currentUser?.detail_data?.outlet?.guid)}
  )
  const data = useMemo(() => productData?.response?.data || [], [productData])
  const columns = useMemo(() => bmoRawMaterialColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable(
    {
      columns,
      data,
      initialState: {pageIndex: (page || 1) - 1},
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
              {headers.map((column: ColumnInstance<BmoProduct>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<BmoProduct>, i) => {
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
      <BmoProductListPagination />
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export {BmoProductTable}
