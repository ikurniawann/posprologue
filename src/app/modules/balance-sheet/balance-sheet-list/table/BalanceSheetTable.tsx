import { KTCardBody } from '@/_metronic/helpers'
import { useEffect, useMemo } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { useTable, ColumnInstance, Row } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { BalanceSheet } from '../../core/_models'
import { BalanceSheetListLoading } from '../components/loading/BalanceSheetListLoading'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { balanceSheetColumns } from './columns/_columns'

const BalanceSheetTable = () => {
  const balanceSheets = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => balanceSheets, [balanceSheets])
  const columns = useMemo(() => balanceSheetColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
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
              {headers.map((column: ColumnInstance<BalanceSheet>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<BalanceSheet>, i) => {
                prepareRow(row)
                const balanceSheet = balanceSheets[i];
                const last = (i === (balanceSheets || []).length - 1)

                return <>
                  <td className='fw-bold'>
                    <span className='col-12'>{`${balanceSheet.assets_liability ?? ''}`}</span>
                  </td>
                  <CustomRow row={row} key={`row-${i}-${row.id}`} />
                  {last &&
                    <tr>
                      <td style={{ paddingLeft: '0.75rem' }}>
                        <span className='h5'>Total {balanceSheet.assets_liability ?? ''}
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={balanceSheet.total_assets_liability! < 0? 'h5 text-danger' : 'h5'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                balanceSheet.total_assets_liability || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                    </tr>}
                </>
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
      {isLoading && <BalanceSheetListLoading />}
    </KTCardBody>
  )
}

export { BalanceSheetTable }
