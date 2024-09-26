import {KTCardBody} from '@/_metronic/helpers'
import {useEffect, useMemo} from 'react'
import {ColumnInstance, Row, useTable} from 'react-table'
import {CustomRow} from './columns/CustomRow'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {formatIntl} from '@/app/utils'
import { useQueryResponseData, useQueryResponseLoading, useQueryResponsePagination } from '../../core/QueryResponseProvider'
import { reportTopProductColumn } from './columns/_columns'
import { initialFilterReportTopProduct, ReportTopProductList } from '../../core/_model'
import { useQueryRequest } from '../../core/QueryRequestProvider'
import { useAuth } from '@/app/modules/auth'

const ReportTopProductTable = () => {
  const {currentUser} = useAuth()
  
  const reportTopProduct = useQueryResponseData()
  const parsedTopProducts = reportTopProduct?.list?.map((value) =>  ({...value, summary_total_product: reportTopProduct?.summary.total_product, summary_total_modifier: reportTopProduct?.summary.total_modifier}))
  const isLoading = useQueryResponseLoading()
  const {updateState} = useQueryRequest()
  const data = useMemo(() => parsedTopProducts, [parsedTopProducts])
  const summary = useMemo(() => reportTopProduct?.summary, [reportTopProduct])
  const columns = useMemo(() => reportTopProductColumn, [])
  const { headers, rows, prepareRow} = useTable({
    columns,
    data: data || [],
  })

  const outlet = useMemo(() => {
    return currentUser?.detail_data?.outlet
  }, [currentUser])

  useEffect(() => {
    if (Boolean(outlet)) {
      updateState({...initialFilterReportTopProduct, outlet_id: outlet?.guid})
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outlet])

  return (
    <KTCardBody className='px-4 pb-0'>
      <div className='table-responsive'>
        <table
          id='kt_table_sales_payment_channel'
          className='table align-middle table-row-dashed fs-6 gy-5 no-footer mb-0'
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<ReportTopProductList>, index: number) => (
                <CustomHeaderColumn
                  key={column.id}
                  column={column}
                />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6'>
            <>
              <tr className='bg-light-success'>
                <td className='fw-bold'></td>
                <td className='fw-bold'></td>
                <td className='fw-bold'></td>
                <td className='fw-bold'>
                  {summary?.total_qty || 0}
                </td>
                {/* <td className='fw-bold'>{formatIntl({num: summary?.total_discount || 0, fraction: 2})}</td> */}
                <td className='fw-bold'>
                  {formatIntl({num: (summary?.total_product + summary?.total_modifier) || 0, showSign: true, fraction: 2})}
                </td>
                <td className='fw-bold'></td>
              </tr>
              {rows.map((row: Row<ReportTopProductList>, i) => {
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

export {ReportTopProductTable}
