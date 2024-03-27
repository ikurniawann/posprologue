import { KTCardBody, KTIcon, KTSVG } from '@/_metronic/helpers'
import { useMemo, useRef, useState } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { SalesByOutletData } from '../../../sales-by-outlet/core/_models'
import { CustomRow } from '../../../sales-by-outlet/sales-by-outlet-list/table/columns/CustomRow'
import { CustomHeaderColumn } from '../../../sales-by-outlet/sales-by-outlet-list/table/columns/CustomHeaderColumn'
import { reportBillingClientColumn, reportBillingClientOutletColumn } from './columns/_columns' 
import { formatIntl, optionsMonthEn } from '@/app/utils'
import { useQueryResponseData, useQueryResponseLoading } from '@/app/modules/billing-client/core/QueryResponseProvider'
import { ListOutletData, ReportBillingClientData, ReportBillingClientResponseData } from '../../core/_models'
import moment from 'moment'
import { getReportBillingDetail } from '../../core/_requests'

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
  const closeModalRef = useRef<HTMLDivElement>(null)
  const reportBillingClient = useQueryResponseData()
  const [detailData, setDetailData] = useState<ReportBillingClientData>()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => reportBillingClient, [reportBillingClient])
  const detailReportdata = useMemo(() => detailData, [detailData])
  const columns = useMemo(() => reportBillingClientColumn, [])
  const detailColumns = useMemo(() => reportBillingClientOutletColumn, [])
  const { getTableBodyProps, getTableProps, headers, rows, prepareRow } = useTable({
    columns,
    data: data || [],
  })
  const { getTableBodyProps: getTableBodyDetailProps, getTableProps: getTableDetailProps, headers: headersDetail, rows: rowsDetail, prepareRow: prepareRowDetail } = useTable({
    columns: detailColumns,
    data: detailReportdata?.outlet || [],
  })

  const fetchDetailOutlets = async (guid?: string) => {
    const data = await getReportBillingDetail(guid as string)
    if (data) {
      console.log(data)
      setDetailData(data)
    }
  }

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
                          >
                            <div>{field.label}</div>
                          </td>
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
                                    <td className='fw-bold'>
                                      <div className='d-flex align-items-center'>
                                        <div>
                                          {monthData[field.key]}
                                        </div>
                                        <div>
                                            {field.label === "All Outlets" || field.label === "Active Outlets" ? (
                                            <div className='ms-4 text-info fs-9 cursor-pointer'
                                              role='button'
                                              data-bs-toggle='modal'
                                              data-bs-target='#outlet_modal'
                                              onClick={() => fetchDetailOutlets(monthData.guid)}
                                            >
                                              <KTIcon iconName='eye' className='fs-3 text-info' />
                                            </div>
                                          ) : ''}
                                        </div>
                                      </div>
                                    </td>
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
                  </>
                </tbody>
              </table>
            </div>
          </KTCardBody>
        ))
      }

      <div className='modal fade' tabIndex={-1} id='outlet_modal'>
        <div className='modal-dialog min-w-800px'>
          <div className='modal-content'>
            <div className='modal-header'>
              <div className='col-12 d-flex justify-content-between align-items-center'>
                <div>
                  Periode: {`${moment(detailData?.start_date).format("DD MMMM YYYY")} - ${moment(detailData?.end_date).format("DD MMMM YYYY")}`}
                </div>
                <div
                  className='btn btn-icon btn-sm btn-active-light-primary ms-4'
                  data-bs-dismiss='modal'
                  id='closeModal'
                  ref={closeModalRef}
                  aria-label='Close'
                >
                  <KTSVG
                    path='/media/icons/duotune/arrows/arr061.svg'
                    className='svg-icon svg-icon-2x'
                  />
                </div>
              </div>
            </div>
            <div className='modal-body'>
              <div className='table-responsive'>
                <table
                  id='kt_table_sales_payment_channel'
                  className='table align-middle table-row-dashed fs-6 gy-5 no-footer mb-0'
                >
                  <thead>
                    {headersDetail.map((column: ColumnInstance<ListOutletData>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </thead>
                  <tbody>
                    {rowsDetail.length > 0 ? (
                      rowsDetail.map((row: Row<ListOutletData>, i) => {
                        prepareRowDetail(row)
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
            </div>

            <div className='modal-footer'>
              <button
                type='button'
                className='btn btn-light'
                data-bs-dismiss='modal'
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export { BillingClientExecutive }
