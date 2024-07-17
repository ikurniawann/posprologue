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
import {BmoRawMaterial} from '../../core/_models'
import {bmoRawMaterialColumns} from './columns/_columns'
import {BmoRawMaterialListPagination} from '../components/pagination/BmoRawMaterialListPagination'
import {useRawMaterialBomRequest} from '../../core/_store'
import {useQuery} from 'react-query'
import {getRawMaterialBomList} from '../../core/_request'
import {useSearchParams} from 'react-router-dom'
import {useAuth} from '@/app/modules/auth'

const BmoRawMaterialTable = () => {
  //   const products = useQueryResponseData()
  //   const isLoading = useQueryResponseLoading()
  //   const {page, totalCount} = useQueryResponsePagination()
  const [param] = useSearchParams()
  const {currentUser} = useAuth()

  const page = useMemo(() => {
    return Number(param.get('page')) || 1
  }, [param])

  const {state} = useRawMaterialBomRequest()
  const {data: rawMaterialData, isLoading} = useQuery(
    `${QUERIES.RAW_MATERIAL_BOM_LIST}-${JSON.stringify(state)}-${page}`,
    () => {
      return getRawMaterialBomList({
        ...state,
        filter: {
          ...state.filter,
          set_outlet_id: Boolean(currentUser?.detail_data?.outlet?.guid),
          outlet_id: currentUser?.detail_data?.outlet?.guid,
        },
        page: page || 1,
      })
    },
    {keepPreviousData: true, enabled: Boolean(currentUser?.detail_data?.outlet?.guid)}
  )
  const data = useMemo(() => rawMaterialData?.response?.data || [], [rawMaterialData])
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
