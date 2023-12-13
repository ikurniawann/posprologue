import {KTCardBody} from '@/_metronic/helpers'
import {useEffect, useMemo} from 'react'
import {FormattedNumber} from 'react-intl'
import {useSalesPaymentChannel} from '../core/RequestProvider'
import { useQueryResponseData, useQueryResponseLoading } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/QueryResponseProvider'
import { reportPaymentChannelColumn } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/table/columns/_columns'
import { ColumnInstance, Row, useTable } from 'react-table'
import { ListReportByPaymentChannel } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/_models'
import { CustomHeaderColumn } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/table/columns/CustomHeaderColumn'
import { CustomRow } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/table/columns/CustomRow'

const availablePaymentChannel = [
  {
    total: 'cash_grandtotal',
    percent: 'percentage_cash'
  },
  {
    total: 'chargeinroom_grandtotal',
    percent: 'percentage_chargeinroom'
  },
  {
    total: 'qris_grandtotal',
    percent: 'percentage_qris'
  },
  {
    total: 'edc_grandtotal',
    percent: 'percentage_edc'
  },
  {
    total: 'redeemvoucher_grandtotal',
    percent: 'percentage_redeemvoucher'
  },
  {
    total: 'complimentaryvoucher_grandtotal',
    percent: 'percentage_complimentaryvoucher'
  },
]

const SalesPaymentChannelTable = () => {
  const paymentChannels = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => paymentChannels?.list, [paymentChannels?.list])
  const columns = useMemo(() => reportPaymentChannelColumn, [])
  const { getTableBodyProps, getTableProps, headers, rows, prepareRow } = useTable({
    columns,
    data: data ? data as ListReportByPaymentChannel[] : [],
  })

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_sales_payment_channel'
          className='table align-middle table-row-dashed fs-6 gy-5 no-footer mb-0'
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<ListReportByPaymentChannel>, index: number) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6'>
            <>
              <tr>
                <td
                  className='freeze-table d-flex flex-row bg-light-success gap-3 fs-4'
                  style={{
                    width: '400px',
                    paddingTop: '16px',
                    boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                    borderWidth: '0px !important',
                  }}
                >
                  <div className='w-100 h-100 text-white'>&nbsp;</div>
                </td>
                {availablePaymentChannel.map((pc, i) => {
                  // console.log(summaryChannels?.summary?.cash_grandtotal)
                  if (i === 0) {
                    return (
                      <td
                        className='fw-bold bg-light-success fs-4'
                        style={{
                          paddingLeft: '478px',
                          minWidth: '662px',
                          whiteSpace: 'nowrap',
                          borderWidth: '0px !important',
                        }}
                      >
                        Rp. <FormattedNumber value={paymentChannels?.summary ? paymentChannels?.summary[pc.total] : 0} />
                      </td>
                    )
                  }

                  return (
                    <td className='min-w-200px fw-bold bg-light-success fs-4'>
                      Rp. <FormattedNumber value={paymentChannels?.summary ? paymentChannels?.summary[pc.total] : 0} />
                    </td>
                  )
                })}
              </tr>
              <tr>
                <td
                  className='freeze-table d-flex flex-row bg-light-secondary gap-3 fs-4'
                  style={{
                    minWidth: '400px',
                    paddingTop: '16px',
                    boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                    borderWidth: '0px !important',
                  }}
                >
                  <div className='w-100 h-100 text-white'>&nbsp;</div>
                </td>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <td
                        className='bg-light-secondary fs-4'
                        style={{
                          paddingLeft: '478px',
                          minWidth: '662px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {paymentChannels?.summary ? paymentChannels?.summary[pc.percent] : 0}
                      </td>
                    )
                  }

                  return (
                    <td className='min-w-200px bg-light-secondary fs-4'>
                      {paymentChannels?.summary ? paymentChannels?.summary[pc.percent] : 0}
                    </td>
                  )
                })}
              </tr>

              {rows.map((row: Row<ListReportByPaymentChannel>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })}
              <tr>
                <td
                  className='freeze-table d-flex flex-row bg-light-secondary gap-3 fs-4'
                  style={{
                    width: '400px',
                    paddingTop: '16px',
                    boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                  }}
                >
                  <div className='w-100 h-100 text-white'>&nbsp;</div>
                </td>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <td
                        className='bg-light-secondary fs-4'
                        style={{
                          paddingLeft: '478px',
                          minWidth: '662px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {paymentChannels?.summary ? paymentChannels?.summary[pc.percent] : 0}
                      </td>
                    )
                  }

                  return (
                    <td className='min-w-200px bg-light-secondary'>{paymentChannels?.summary ? paymentChannels?.summary[pc.percent] : 0}</td>
                  )
                })}
              </tr>
              <tr>
                <td
                  className='freeze-table d-flex flex-row bg-light-success gap-3 fs-4'
                  style={{
                    width: '400px',
                    paddingTop: '16px',
                    boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                  }}
                >
                  <div className='w-100 h-100 text-white'>&nbsp;</div>
                </td>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <td
                        className='fw-bold bg-light-success fs-4'
                        style={{
                          paddingLeft: '478px',
                          minWidth: '662px',
                          whiteSpace: 'nowrap',
                          borderWidth: '0px !important',
                        }}
                      >
                        Rp. <FormattedNumber value={paymentChannels?.summary ? paymentChannels?.summary[pc.total] : 0} />
                      </td>
                    )
                  }

                  return (
                    <td className='min-w-200px fw-bold bg-light-success fs-4'>
                      Rp. <FormattedNumber value={paymentChannels?.summary ? paymentChannels?.summary[pc.total] : 0} />
                    </td>
                  )
                })}
              </tr>
            </>
          </tbody>
        </table>
      </div>
    </KTCardBody>
  )
}

export {SalesPaymentChannelTable}
