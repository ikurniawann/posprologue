import { KTCardBody } from '@/_metronic/helpers'
import { FC, useEffect, useMemo } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { useTable, ColumnInstance, Row } from 'react-table'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { balanceSheetColumns } from './columns/_columns'
import { BalanceSheet } from '@/app/modules/balance-sheet/core/_models'
import { useBeginningBalance } from '../../../core/BeginningBalanceProvider'

type Props = {
  beginningBalances: BalanceSheet[]
}

const BeginingBalanceTable: FC<Props> = ({ beginningBalances }) => {
  const { accountCurrents } = useBeginningBalance()
  const assetsFilter = beginningBalances.filter(e => e.assets_liability === 'ASSETS')
  const liabilityFilter = beginningBalances.filter(e => e.assets_liability !== 'ASSETS')
  const dataAssets = useMemo(() => assetsFilter, [assetsFilter])
  const dataLiability = useMemo(() => liabilityFilter, [liabilityFilter])
  const columns = useMemo(() => balanceSheetColumns, [])
  const { getTableProps: getTablePropsAsset, getTableBodyProps: getTableBodyPropsAsset, headers: headersAsset, rows: rowsAsset, prepareRow: prepareRowAsset } = useTable({
    columns,
    data: dataAssets,
  })
  const { getTableProps: getTablePropsLiability, getTableBodyProps: getTableBodyPropsLiability, headers: headersLiability, rows: rowsLiability, prepareRow: prepareRowLiability } = useTable({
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

                  const filteredList = accountCurrents?.filter((item) =>
                    item.assets_liability === balanceSheet.assets_liability
                  )

                  const sumTotal = filteredList?.reduce(
                    (accumulator, currentValue) => accumulator + currentValue.debit + currentValue.credit,
                    0
                  )

                  return <>
                    <td key={i + '-header'} className='fw-bold'>
                      <span className='col-12'>{`${balanceSheet.assets_liability ?? ''}`}</span>
                    </td>
                    <CustomRow row={row} key={`row-${i}-${row.id}`} />
                    {last &&
                      <tr key={i + '-total'}>
                        <td style={{ paddingLeft: '0.75rem' }}>
                          <span className='h5'>Total {balanceSheet.assets_liability ?? ''}
                          </span>
                        </td>
                        <td className='fw-bold' style={{ paddingLeft: '1.25rem' }}>
                          <span className={sumTotal! < 0 ? 'h5 text-danger' : 'h5'}>
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={
                                  sumTotal || 0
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

                  const filteredList = accountCurrents?.filter((item) =>
                    item.assets_liability === balanceSheet.assets_liability
                  )

                  const filteredPrevList = accountCurrents?.filter((item) =>
                    item.assets_liability === balanceSheetPrev?.assets_liability
                  )

                  const sumTotal = filteredList?.reduce(
                    (accumulator, currentValue) => accumulator + currentValue.debit + currentValue.credit,
                    0
                  )

                  const sumPrevTotal = filteredPrevList?.reduce(
                    (accumulator, currentValue) => accumulator + currentValue.debit + currentValue.credit,
                    0
                  )

                  return <>
                  {last &&
                      <tr>
                        <td style={{ paddingLeft: '0.75rem' }}>
                          <span className='h5'>Total {balanceSheetPrev?.assets_liability ?? ''}
                          </span>
                        </td>
                        <td className='fw-bold' style={{ paddingLeft: '1.25rem' }}>
                          <span className={(sumPrevTotal ?? 0) < 0 ? 'h5 text-danger' : 'h5'}>
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={
                                  sumPrevTotal || 0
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
                        <td className='fw-bold' style={{ paddingLeft: '1.25rem' }}>
                          <span className={sumTotal! < 0 ? 'h5 text-danger' : 'h5'}>
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={
                                  sumTotal || 0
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
    </KTCardBody>
  )
}

export { BeginingBalanceTable }
