import { KTCardBody } from '@/_metronic/helpers'
import { useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { SalesByOutletData } from '../../core/_models'
import { CustomRow } from './columns/CustomRow'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { freezedTableReportSalesByOutlet, reportSalesByOutletColumn } from './columns/_columns'
import { formatIntl } from '@/app/utils'

const SalesByOutletTable = () => {
  const salesByOutlet = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => salesByOutlet?.outlet, [salesByOutlet])
  const summary = useMemo(() => salesByOutlet?.summary, [salesByOutlet])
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
              <tr className='bg-light-success'>
                <td
                  className='min-w-350px freeze-table bg-light-success d-flex gap-8 prevent-select'
                  style={{ paddingTop: '16px', boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)' }}
                >
                  &nbsp;
                </td>
                <td className='w-350px bg-white d-flex prevent-select'>
                  {summary?.total_transaction}
                </td>
                <td className='fw-bold'>{summary?.total_transaction}</td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.total_quantity, fraction: 0 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.target_treatment, fraction: 0 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.gross_revenue, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>{formatIntl({ num: summary?.cogs, fraction: 2 })}</td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.gross_profit, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.total_product_discount, fraction: 0 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.subtotal, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.tax, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.service_charge, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.discount_transaction, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({
                    num: summary?.revenue_exclude_tax_services,
                    showSign: true,
                    fraction: 2,
                  })}
                </td>
                <td className='fw-bold'>{formatIntl({ num: summary?.rounding, fraction: 2 })}</td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.grandtotal, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.target_revenue, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.revenue_share_to_outlet, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.revenue_share_to_hotel, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.service_share_to_outlet, showSign: true, fraction: 2 })}
                </td>
                <td className='fw-bold'>
                  {formatIntl({ num: summary?.service_share_to_hotel, showSign: true, fraction: 2 })}
                </td>
              </tr>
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
