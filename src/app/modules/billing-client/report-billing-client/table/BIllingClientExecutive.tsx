import { KTCardBody } from '@/_metronic/helpers'
import { useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { SalesByOutletData } from '../../../sales-by-outlet/core/_models'
import { CustomRow } from '../../../sales-by-outlet/sales-by-outlet-list/table/columns/CustomRow'
import { CustomHeaderColumn } from '../../../sales-by-outlet/sales-by-outlet-list/table/columns/CustomHeaderColumn'
import { reportBillingClientColumn } from './columns/_columns' 
import { formatIntl, optionsMonthEn } from '@/app/utils'
import { useQueryResponseData, useQueryResponseLoading } from '@/app/modules/billing-client/core/QueryResponseProvider'
import { ReportBillingClientData, ReportBillingClientResponseData } from '../../core/_models'
import moment from 'moment'

const billingClientField = [
  {
    label: "All Outlets",
    key: "total_outlet"
  },
  {
    label: "Active Outlets",
    key: "total_outlet_active"
  },
  {
    label: "Billing Amount",
    key: "amount"
  },
  {
    label: "Total Billing",
    key: "grandtotal"
  },
  {
    label: "Due Date",
    key: "due_date"
  },
  {
    label: "Status",
    key: "status"
  },
  {
    label: "Payment Date",
    key: "payment_date"
  },
]

const BillingClientExecutive = () => {
  const reportBillingClient = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => reportBillingClient, [reportBillingClient])
  const columns = useMemo(() => reportBillingClientColumn, [])
  const { getTableBodyProps, getTableProps, headers, rows, prepareRow } = useTable({
    columns,
    data: data || [],
  })

  return (
    <>
      {
        data?.map((item: ReportBillingClientResponseData) => (
          <KTCardBody className='px-4 pb-0'>
            <label className='fw-bolder mb-4 fs-3'>{item.year}</label>
            <div className='table-responsive'>
              <table
                id='kt_table_sales_payment_channel'
                className='table align-middle table-row-dashed fs-6 gy-5 no-footer mb-0'
              >
                <thead>
                  <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                    <th className='freeze-table d-flex flex-row bg-white gap-3'
                      style={{
                        width: '250px',
                        boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                        border: 'none',
                      }}>&nbsp;</th>
                    <th className='freeze-table d-flex flex-row bg-white gap-3'
                      style={{
                        width: '250px',
                        boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                        border: 'none',
                      }}>&nbsp;</th>
                    {
                      optionsMonthEn.map((item: any) => (
                        <th className='min-w-150px text-nowrap'>
                          {item.label}
                        </th>
                      ))
                    }
                  </tr>
                  {/* {headers.map((column: ColumnInstance<SalesByOutletData>, index: number) => (
                    <CustomHeaderColumn
                      key={column.id}
                      column={column}
                    // isFreeze={freezedTableReportSalesByOutlet.includes(column.id)}
                    />
                  ))} */}
                </thead>
                <tbody className='text-dark mb-1 fs-6'>
                  <>
                    <tr>
                      <td
                        className='min-w-250px freeze-table bg-secondary d-flex gap-8 prevent-select'
                        style={{
                          boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                        }}
                      >&nbsp;</td>
                      <td className='min-w-250px bg-secondary d-flex gap-8 prevent-select'>&nbsp;</td>
                      {
                        optionsMonthEn.map((monthItem: any) => {
                          const monthData = item.list?.find((listItem: ReportBillingClientData) => listItem.month === parseInt(monthItem.value))
                          if (monthData  && monthData.status !== "Draft") {
                            return (
                              <td className='bg-secondary fw-bold'>{`${moment(monthData.start_date).format("DD-MMM")} - ${moment(monthData.end_date).format("DD-MMM")}`}</td>
                            )
                          } else {
                            return (
                              <td className='bg-secondary'>-</td>
                            )
                          }
                        })
                      }
                    </tr>
                    {
                      billingClientField.map((field: any) => (
                        <tr>
                          <td
                            className='min-w-250px freeze-table bg-white d-flex gap-8 prevent-select text-muted fw-bolder fs-7 text-uppercase'
                            style={{
                              boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                            }}
                          >{field.label}</td>
                          <td className='w-250px d-flex prevent-select text-muted fw-bolder fs-7 text-uppercase bg-white gap-8'>{field.label}</td>
                          {
                            optionsMonthEn.map((monthItem: any) => {
                              const monthData = item.list?.find((listItem: ReportBillingClientData) => listItem.month === parseInt(monthItem.value))
                              if (monthData && monthData.status !== "Draft") {
                                if (field.key === "amount" || field.key === "grandtotal") {
                                  return (
                                    <td className='fw-bold'>{formatIntl({ num: monthData[field.key], showSign: true, fraction: 2 })}</td>
                                  )
                                } else if (field.key === "payment_date") {
                                  return (
                                    <td className='fw-bold'>{monthData[field.key] ? moment(monthData[field.key]).format("DD-MMM-YY") : "-"}</td>
                                  )
                                } else if (field.key === "status") {
                                  return (
                                    <td className={`fw-bold ${monthData[field.key] === "Paid" ? 'bg-success' : 'bg-warning'}`}>
                                      {monthData[field.key]}
                                    </td>
                                  )
                                } else if (field.key === "due_date") {
                                  let color: string = 'text-black'
                                  if (monthData.status === "Awaiting Payment" && moment() < moment(monthData.due_date)) {
                                    color = 'text-primary'
                                  }
                                  if (monthData.status === "Awaiting Payment" && moment() >= moment(monthData.due_date)) {
                                    color = 'text-danger'
                                  }

                                  return (
                                    <td className={`fw-bold ${color}`}>
                                      {monthData[field.key] ? moment(monthData[field.key]).format("DD-MMM-YY") : "-"}
                                    </td>
                                  )
                                } else {
                                  return (
                                    <td className='fw-bold'>{monthData[field.key]}</td>
                                  )
                                }
                              } else {
                                return (
                                  <td>-</td>
                                )
                              }
                            })
                          }
                        </tr>
                      ))
                    }
                    
                    {/* <tr className='bg-light-success'>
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
                    </tr> */}
                    {/* <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                      {rows.map((row: Row<SalesByOutletData>, i) => {
                        prepareRow(row)
                        return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                      })}
                    </tr> */}
                  </>
                </tbody>
              </table>
            </div>
          </KTCardBody>
        ))
      }
    </>
  )
}

export { BillingClientExecutive }
