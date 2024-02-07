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
  const assetsFilter = balanceSheets.filter(e => e.assets_liability === 'ASSETS')
  const liabilityFilter = balanceSheets.filter(e => e.assets_liability !== 'ASSETS')
  const dataAssets = useMemo(() => assetsFilter, [assetsFilter])
  const dataLiability = useMemo(() => liabilityFilter, [liabilityFilter])
  const columns = useMemo(() => balanceSheetColumns, [])
  const { getTableProps : getTablePropsAsset, getTableBodyProps: getTableBodyPropsAsset, headers: headersAsset, rows: rowsAsset, prepareRow: prepareRowAsset } = useTable({
    columns,
    data: dataAssets,
  })
  const { getTableProps : getTablePropsLiability, getTableBodyProps: getTableBodyPropsLiability, headers: headersLiability, rows: rowsLiability, prepareRow: prepareRowLiability } = useTable({
    columns,
    data: dataLiability,
  })

  return (
    <KTCardBody className='py-4'>
      <div className='row'>
        <div className='table-responsive col-6'>
          <table
            id='kt_table_transaction_history'
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
            {...getTablePropsAsset()}
          >
            <thead>
              <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                {headersAsset.map((column: ColumnInstance<BalanceSheet>) => (
                  <CustomHeaderColumn key={column.id} column={column} />
                ))}
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6' {...getTableBodyPropsAsset()}>
              {rowsAsset.length > 0 ? (
                rowsAsset.map((row: Row<BalanceSheet>, i) => {
                  prepareRowAsset(row)
                  const balanceSheet = assetsFilter[i];
                  const last = (i === (assetsFilter || []).length - 1)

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
                          <span className={balanceSheet.total_assets_liability! < 0 ? 'h5 text-danger' : 'h5'}>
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
        <div className='table-responsive col-6'>
          <table
            id='kt_table_transaction_history'
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
            {...getTablePropsLiability()}
          >
            <thead>
              <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                {headersLiability.map((column: ColumnInstance<BalanceSheet>) => (
                  <CustomHeaderColumn key={column.id} column={column} />
                ))}
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6' {...getTableBodyPropsLiability()}>
              {rowsLiability.length > 0 ? (
                rowsLiability.map((row: Row<BalanceSheet>, i) => {
                  prepareRowLiability(row)
                  const balanceSheet = liabilityFilter[i]
                  const balanceSheetPrev = liabilityFilter[i-1]
                  const last = (i === (liabilityFilter || []).length - 1)

                  return <>
                   {last &&
                      <tr>
                        <td style={{ paddingLeft: '0.75rem' }}>
                          <span className='h5'>Total {balanceSheetPrev?.assets_liability ?? ''}
                          </span>
                        </td>
                        <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                          <span className={(balanceSheetPrev?.total_assets_liability ?? 0) < 0 ? 'h5 text-danger' : 'h5'}>
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={
                                  balanceSheetPrev?.total_assets_liability || 0
                                }
                              />
                            </IntlProvider>
                          </span>
                        </td>
                      </tr>}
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
                          <span className={balanceSheet.total_assets_liability! < 0 ? 'h5 text-danger' : 'h5'}>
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
      </div>
      {isLoading && <BalanceSheetListLoading />}
    </KTCardBody>
  )
}

export { BalanceSheetTable }
