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
import {bmoRawMaterialColumns} from './columns/_columns'
import {ModifierBomListPagination} from '../components/pagination/ModifierBomListPagination'
import {useModifierBomRequest} from '../../core/_store'
import {useQuery} from 'react-query'
import {getModifierBomList} from '../../core/_request'
import {useSearchParams} from 'react-router-dom'
import {ModifierBom} from '../../core/_models'

const ModifierBomTable = () => {
  //   const products = useQueryResponseData()
  //   const isLoading = useQueryResponseLoading()
  //   const {page, totalCount} = useQueryResponsePagination()
  const [param] = useSearchParams()

  const page = useMemo(() => {
    return Number(param.get('page')) || 1
  }, [param])

  const {state} = useModifierBomRequest()
  const {data: productData, isLoading} = useQuery(
    `${QUERIES.MODIFIER_BOM_LIST}-${JSON.stringify(state)}-${page}`,
    () => {
      return getModifierBomList({...state, page: page || 1})
    },
    {keepPreviousData: true}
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
              {headers.map((column: ColumnInstance<ModifierBom>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ModifierBom>, i) => {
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
      <ModifierBomListPagination />
      {/* {isLoading && <TableLoading />} */}
    </KTCardBody>
  )
}

export {ModifierBomTable}
