import {KTCardBody} from '@/_metronic/helpers'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {useEffect, useMemo} from 'react'
import {ColumnInstance, Row, usePagination, useTable} from 'react-table'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import {assistanceTherapistColumns} from './columns/_columns'
import {AssistanceTherapistListPagination} from '../components/pagination/AssistanceTherapistListPagination'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import {AssistanceTherapist, initialFilterAssistanceTherapist} from '../../core/_models'
import {useQueryRequest} from '../../core/QueryRequestProvider'
import {useAuth} from '@/app/modules/auth'

const AssistanceTherapistTable = () => {
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {page, totalCount} = useQueryResponsePagination()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => assistanceTherapistColumns, [])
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

  // useEffect(() => {
  //   updateState({
  //     filter: {
  //       ...initialFilterAssistanceTherapist.filter,
  //       employee_guid_value: currentUser?.detail_data?.guid ? [currentUser?.detail_data?.guid] : [],
  //       set_employee_guid: Boolean(currentUser?.detail_data?.guid),
  //     },
  //     ...updateState,
  //   })
  // }, [])

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_transaction_history'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<AssistanceTherapist>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<AssistanceTherapist>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={8}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <AssistanceTherapistListPagination />
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export {AssistanceTherapistTable}
