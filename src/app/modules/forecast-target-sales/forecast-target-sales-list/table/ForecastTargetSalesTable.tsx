import { KTCardBody } from '@/_metronic/helpers'
import {FC, useMemo} from 'react'
import {ColumnInstance, Row, useTable} from 'react-table'
import { ForecastTargetSalesListPagination } from '../components/pagination/ForecastTargetSalesListPagination'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { forecaseTargetSalesColumns } from './columns/_columns'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { ForecastTargetSalesListLoading } from '../components/loading/ForecastTargetSalesLoading'
import { ForecastTargetSales } from '../../core/_models'

export const ForecastTargetSalesTable: FC = () => {
  const forecaseTargetSales = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => forecaseTargetSales, [forecaseTargetSales])
  const columns = useMemo(() => forecaseTargetSalesColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <>
        <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_partnerOrganizer'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<ForecastTargetSales>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-gray-600 fw-bold' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ForecastTargetSales>, i) => {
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
      <ForecastTargetSalesListPagination />
      {isLoading && <ForecastTargetSalesListLoading />}
    </KTCardBody>
    </>
  )
}