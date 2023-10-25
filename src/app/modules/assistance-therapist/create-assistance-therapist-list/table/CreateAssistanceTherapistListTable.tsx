import { KTCardBody } from '@/_metronic/helpers'
import { useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { AssistanceTherapist } from '../../core/_models'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { createAssistanceTherapistColumns } from './columns/_columns'

const CreateAssistanceTherapistTable = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => products, [products])
  const columns = useMemo(() => createAssistanceTherapistColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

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
    </KTCardBody>
  )
}

export { CreateAssistanceTherapistTable }

