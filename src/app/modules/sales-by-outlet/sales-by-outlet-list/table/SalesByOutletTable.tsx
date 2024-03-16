import { KTCardBody } from '@/_metronic/helpers'
import { useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { SalesByOutletData } from '../../core/_models'
import { CustomRow } from './columns/CustomRow'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { freezedTableReportSalesByOutlet, reportSalesByOutletColumn } from './columns/_columns'

const SalesByOutletTable = () => {
  const salesByOutlet = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => salesByOutlet, [salesByOutlet])
  const columns = useMemo(() => reportSalesByOutletColumn, [])
  const { getTableBodyProps, getTableProps, headers, rows, prepareRow } = useTable({
    columns,
    data: data || [],
  })

  return (
    <KTCardBody className='px-4 pb-0'>
      <div className='table-responsive'>
        <table
          id='kt_table_sales_payment_channel'
          className='table align-middle table-row-dashed fs-6 gy-5 no-footer mb-0'
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<SalesByOutletData>, index: number) => (
                <CustomHeaderColumn
                  key={column.id}
                  column={column}
                // isFreeze={freezedTableReportSalesByOutlet.includes(column.id)}
                />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6'>
            <>
              {rows.map((row: Row<SalesByOutletData>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })}
            </>
          </tbody>
        </table>
      </div>
    </KTCardBody>
  )
}

export { SalesByOutletTable }
