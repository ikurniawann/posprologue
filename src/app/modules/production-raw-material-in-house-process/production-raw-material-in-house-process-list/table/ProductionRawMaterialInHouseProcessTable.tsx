import {useQuery} from 'react-query'
import {useProductionRawMaterialInHouseProcessRequest} from '../../core/_store'
import {KTCardBody, QUERIES} from '@/_metronic/helpers'
import {getInHouseProcessList} from '../../core/_request'
import {useMemo} from 'react'
import {productionRawMaterialInHouseProcessColumns} from './columns/_columns'
import {usePagination, useTable} from 'react-table'
import {CustomHeaderColumn} from '@/components/table/CustomHeaderColumn'
import {CustomRow} from '@/components/table/CustomRow'
import {ProductionRawMaterialInHouseProcessListPagination} from '../components/pagination/ProductionRawMaterialInHouseProcessListPagination'

const ProductionRawMaterialInHouseProcessTable = () => {
  const {state} = useProductionRawMaterialInHouseProcessRequest()

  const {data: processData, isLoading} = useQuery(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS}-${JSON.stringify(state)}`,
    () => {
      return getInHouseProcessList(state)
    },
    {keepPreviousData: true}
  )

  const data = useMemo(() => processData?.response?.data || [], [processData])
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
              {headers.map((column) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row, i) => {
                prepareRow(row)
                return <CustomRow key={i} row={row} />
              })
            ) : (
              <tr>
                <td colSpan={headers.length} className='text-center py-10'>
                  {isLoading ? 'Loading...' : 'No data'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <ProductionRawMaterialInHouseProcessListPagination />
    </KTCardBody>
  )
}

export {ProductionRawMaterialInHouseProcessTable}
