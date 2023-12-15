import {useMemo} from 'react'
import {useTable, ColumnInstance, Row} from 'react-table'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import { cashFlowColumns } from './columns/_columns'
import { KTCardBody } from '@/_metronic/helpers'
import { CashFlowListLoading } from '../components/loading/CashFlowListLoading'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { CashFlow } from '../../core/_models'
import { FormattedNumber, IntlProvider } from 'react-intl'

const CashFlowTable = () => {
  const cashFlows = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => cashFlows, [cashFlows])
  const columns = useMemo(() => cashFlowColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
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
                    {headers.map((column: ColumnInstance<CashFlow>) => (
                      <>
                      <CustomHeaderColumn key={column.id} column={column} />
                      </>
                    ))}
                  </tr>
                </thead>
                <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    rows.map((row: Row<CashFlow>, i) => {
                      prepareRow(row)
                      const cashFlow = cashFlows[i];
                      const last = (i === (cashFlows || []).length - 1)

                      const sumDebit = !last? 0 : cashFlows?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_debit!, 0);
                      const sumCredit = !last? 0 : cashFlows?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_credit!, 0);
                      const sumBalance = !last? 0 : cashFlows?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_balance!, 0);

                      return <>
                        <td className='fw-bold'>
                          <span className='h5'>{`(${cashFlow.account_code}) ${cashFlow.name?.en}`}</span>
                        </td>
                        <CustomRow row={row} key={`row-${i}-${row.id}`} />
                        <tr>
                          <td style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>{`TOTAL ${cashFlow.name?.en?.toUpperCase()}`} 
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    cashFlow.total_debit || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    cashFlow.total_credit || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    cashFlow.total_balance || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                        </tr>
                        {last &&
                          <tr>
                            <td style={{ paddingLeft: '0.75rem' }}>
                              <span className='h5'>{`ENDING BALANCE AFTER DEDUCTION NON OPR`}
                              </span>
                            </td>
                            <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                              <span className='h5'>
                                <IntlProvider locale='id'>
                                  <FormattedNumber
                                    value={
                                      sumDebit || 0
                                    }
                                  />
                                </IntlProvider>
                              </span>
                            </td>
                            <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                              <span className='h5'>
                                <IntlProvider locale='id'>
                                  <FormattedNumber
                                    value={
                                      sumCredit || 0
                                    }
                                  />
                                </IntlProvider>
                              </span>
                            </td>
                            <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                              {/* <span className='h5'>
                                <IntlProvider locale='id'>
                                  <FormattedNumber
                                    value={
                                      sumBalance || 0
                                    }
                                  />
                                </IntlProvider>
                              </span> */}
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
      {isLoading && <CashFlowListLoading />}
    </KTCardBody>
  )
}

export {CashFlowTable}
