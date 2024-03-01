import { useMemo } from 'react'
import { useTable, ColumnInstance, Row } from 'react-table'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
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
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })
  const labelTotal = ['OPERATING CASH INFLOW', 'CASH OUTFLOW OPERATING', 'CASH OUTFLOW NON OPERATING CAPITAL EXPENDITURE']

  const sumHeader = (headers: string[]) => {

    let sumHeaderWeek1 = 0
    let sumHeaderWeek2 = 0
    let sumHeaderWeek3 = 0
    let sumHeaderWeek4 = 0
    let sumHeaderWeek5 = 0
    let sumHeaderWeekTotal = 0

    const headerFilters = cashFlows.filter((parent) => headers.filter((x) => x === parent.header)?.length > 0)
    for (const header of headerFilters) {
      for (const tag of header?.tag ?? []) {
        if (tag?.account) {
          for (const account of tag?.account!) {
            sumHeaderWeek1 += account?.value![0]?.value ?? 0
            sumHeaderWeek2 += account?.value![1]?.value ?? 0
            sumHeaderWeek3 += account?.value![2]?.value ?? 0
            sumHeaderWeek4 += account?.value![3]?.value ?? 0
            sumHeaderWeek5 += account?.value![4]?.value ?? 0

            if (account?.value) {
              // sumHeaderWeekTotal += account?.value?.reduce((accumulator, currentValue) => accumulator + currentValue?.value! ?? 0, 0)
            }

          }
        }
      }
    }

    return {
      week1: sumHeaderWeek1,
      week2: sumHeaderWeek2,
      week3: sumHeaderWeek3,
      week4: sumHeaderWeek4,
      week5: sumHeaderWeek5,
      sumHeaderWeekTotal: sumHeaderWeekTotal,
    }

  }

  const sumHeaderBalance = (headers: string[]) => {

    let sumHeaderBeginingBalance = 0
    let sumHeaderDebit = 0
    let sumHeaderCredit = 0
    let sumHeaderEndingBalance = 0
    let sumHeaderWeekTotal = 0

    const headerFilters = cashFlows.filter((parent) => headers.filter((x) => x === parent.header)?.length > 0)
    for (const header of headerFilters) {
      for (const tag of header?.tag ?? []) {
        if (tag?.account) {
          for (const account of tag?.account!) {
            sumHeaderBeginingBalance += account?.value?.beginning_balance ?? 0
            sumHeaderDebit += account?.value?.total_debit ?? 0
            sumHeaderCredit += account?.value?.total_credit ?? 0
            sumHeaderEndingBalance += account?.value?.ending_balance ?? 0

            if (account?.value) {
              // sumHeaderWeekTotal += account?.value?.reduce((accumulator, currentValue) => accumulator + currentValue?.value! ?? 0, 0)
            }

          }
        }
      }
    }

    return {
      begining_balance: sumHeaderBeginingBalance,
      debit: sumHeaderDebit,
      credit: sumHeaderCredit,
      ending_balance: sumHeaderEndingBalance,
      sumHeaderWeekTotal: sumHeaderWeekTotal,
    }

  }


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

                let sumWeek1 = 0
                let sumWeek2 = 0
                let sumWeek3 = 0
                let sumWeek4 = 0
                let sumWeek5 = 0
                let sumWeekTotal = 0

                let sumBeginingBalance = 0
                let sumDebit = 0
                let sumCredit = 0
                let sumEndingBalance = 0


                const totalHeader = sumHeader([cashFlow?.header ?? ''])
                const totalHeaderBalance = sumHeaderBalance([cashFlow?.header ?? ''])
                sumWeek1 = totalHeader.week1
                sumWeek2 = totalHeader.week2
                sumWeek3 = totalHeader.week3
                sumWeek4 = totalHeader.week4
                sumWeek5 = totalHeader.week5
                sumWeekTotal = totalHeader.sumHeaderWeekTotal

                sumBeginingBalance = totalHeaderBalance.begining_balance
                sumDebit = totalHeaderBalance.debit
                sumCredit = totalHeaderBalance.credit
                sumEndingBalance = totalHeaderBalance.ending_balance

                if (cashFlow?.header === 'ENDING CASH FLOW BALANCE') {
                  const totalHeader = sumHeader(['OPENING BALANCE', 'OPERATING CASH INFLOW'])
                  const totalHeaderBalance = sumHeaderBalance(['OPENING BALANCE', 'OPERATING CASH INFLOW'])
                  const totalHeaderCashFlowOperating = sumHeader(['CASH OUTFLOW OPERATING'])
                  const totalHeaderCashFlowOperatingBalance = sumHeaderBalance(['CASH OUTFLOW OPERATING'])
                  totalHeader.week1 = totalHeader.week1 - totalHeaderCashFlowOperating.week1
                  totalHeader.week2 = totalHeader.week2 - totalHeaderCashFlowOperating.week2
                  totalHeader.week3 = totalHeader.week3 - totalHeaderCashFlowOperating.week3
                  totalHeader.week4 = totalHeader.week4 - totalHeaderCashFlowOperating.week4
                  totalHeader.week5 = totalHeader.week5 - totalHeaderCashFlowOperating.week5
                  totalHeader.sumHeaderWeekTotal = totalHeader.sumHeaderWeekTotal - totalHeaderCashFlowOperating.sumHeaderWeekTotal

                  totalHeaderBalance.begining_balance = totalHeaderBalance.begining_balance - totalHeaderCashFlowOperatingBalance.begining_balance
                  totalHeaderBalance.debit = totalHeaderBalance.debit - totalHeaderCashFlowOperatingBalance.debit
                  totalHeaderBalance.credit = totalHeaderBalance.credit - totalHeaderCashFlowOperatingBalance.credit
                  totalHeaderBalance.ending_balance = totalHeaderBalance.ending_balance - totalHeaderCashFlowOperatingBalance.ending_balance

                  sumWeek1 = totalHeader.week1
                  sumWeek2 = totalHeader.week2
                  sumWeek3 = totalHeader.week3
                  sumWeek4 = totalHeader.week4
                  sumWeek5 = totalHeader.week5
                  sumWeekTotal = totalHeader.sumHeaderWeekTotal

                  sumBeginingBalance = totalHeaderBalance.begining_balance
                  sumDebit = totalHeaderBalance.debit
                  sumCredit = totalHeaderBalance.credit
                  sumEndingBalance = totalHeaderBalance.ending_balance

                } else if (cashFlow?.header === 'ENDING BALANCE AFTER DEDUCTION NON OPR') {
                  const totalHeader = sumHeader(['OPENING BALANCE', 'OPERATING CASH INFLOW'])
                  const totalHeaderBalance = sumHeaderBalance(['OPENING BALANCE', 'OPERATING CASH INFLOW'])
                  const totalHeaderCashFlowOperating = sumHeader(['CASH OUTFLOW OPERATING'])
                  const totalHeaderCashFlowOperatingBalance = sumHeaderBalance(['CASH OUTFLOW OPERATING'])
                  const totalHeaderCashFlowNonOperatingCapital = sumHeader(['CASH OUTFLOW NON OPERATING CAPITAL EXPENDITURE'])
                  const totalHeaderCashFlowNonOperatingCapitalBalance = sumHeaderBalance(['CASH OUTFLOW NON OPERATING CAPITAL EXPENDITURE'])

                  totalHeader.week1 = (totalHeader.week1 - totalHeaderCashFlowOperating.week1) - totalHeaderCashFlowNonOperatingCapital.week1
                  totalHeader.week2 = (totalHeader.week2 - totalHeaderCashFlowOperating.week2) - totalHeaderCashFlowNonOperatingCapital.week2
                  totalHeader.week3 = (totalHeader.week3 - totalHeaderCashFlowOperating.week3) - totalHeaderCashFlowNonOperatingCapital.week3
                  totalHeader.week4 = (totalHeader.week4 - totalHeaderCashFlowOperating.week4) - totalHeaderCashFlowNonOperatingCapital.week4
                  totalHeader.week5 = (totalHeader.week5 - totalHeaderCashFlowOperating.week5) - totalHeaderCashFlowNonOperatingCapital.week5
                  totalHeader.sumHeaderWeekTotal = (totalHeader.sumHeaderWeekTotal - totalHeaderCashFlowOperating.sumHeaderWeekTotal) - totalHeaderCashFlowNonOperatingCapital.sumHeaderWeekTotal

                  totalHeaderBalance.begining_balance = (totalHeaderBalance.begining_balance - totalHeaderCashFlowOperatingBalance.begining_balance) - totalHeaderCashFlowNonOperatingCapitalBalance.begining_balance
                  totalHeaderBalance.debit = (totalHeaderBalance.debit - totalHeaderCashFlowOperatingBalance.debit) - totalHeaderCashFlowNonOperatingCapitalBalance.debit
                  totalHeaderBalance.credit = (totalHeaderBalance.credit - totalHeaderCashFlowOperatingBalance.credit) - totalHeaderCashFlowNonOperatingCapitalBalance.credit
                  totalHeaderBalance.ending_balance = (totalHeaderBalance.ending_balance - totalHeaderCashFlowOperatingBalance.ending_balance) - totalHeaderCashFlowNonOperatingCapitalBalance.ending_balance

                  sumWeek1 = totalHeader.week1
                  sumWeek2 = totalHeader.week2
                  sumWeek3 = totalHeader.week3
                  sumWeek4 = totalHeader.week4
                  sumWeek5 = totalHeader.week5
                  sumWeekTotal = totalHeader.sumHeaderWeekTotal

                  sumBeginingBalance = totalHeaderBalance.begining_balance
                  sumDebit = totalHeaderBalance.debit
                  sumCredit = totalHeaderBalance.credit
                  sumEndingBalance = totalHeaderBalance.ending_balance

                }

                return <>
                  <td className='fw-bold'>
                    <span className='h5'>{`${cashFlow.header}`}</span>
                  </td>
                  <td></td>
                  <td></td>
                  {
                    (cashFlow.header !== 'OPERATING CASH INFLOW' &&
                      cashFlow.header !== 'CASH OUTFLOW OPERATING' &&
                      cashFlow?.header?.toLowerCase() !== 'CASH OUTFLOW NON OPERATING CAPITAL EXPENDITURE'.toLocaleLowerCase()) &&
                    <>
                      <td className='fw-bold'>
                        <span className={sumBeginingBalance! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumBeginingBalance || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumDebit! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumDebit || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumCredit! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumCredit || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumEndingBalance! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumEndingBalance || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>

                      {/* <td className='fw-bold'>
                        <span className={sumWeek1! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek1 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumWeek2! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek2 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumWeek3! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek3 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumWeek4! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek4 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumWeek5! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek5 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold'>
                        <span className={sumWeekTotal! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeekTotal || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      */}
                    </>}
                  <CustomRow row={row} key={`row-${i}-${row.id}`} />
                  {labelTotal.find((x) => x === cashFlow.header) &&
                    <tr>
                      <td style={{ paddingLeft: '1.9rem' }}>
                        <span className='h4 text-primary'>TOTAL {cashFlow.header}</span>
                      </td>
                      <td></td>
                      <td></td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumBeginingBalance! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumBeginingBalance || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumDebit! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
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
                        <span className={sumCredit! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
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
                        <span className={sumEndingBalance! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumEndingBalance || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>

                      {/* <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumWeek1! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek1 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumWeek2! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek2 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumWeek3! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek3 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumWeek4! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek4 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumWeek5! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeek5 || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={sumWeekTotal! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                sumWeekTotal || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                      </td> 
                      */}
                    </tr>
                  }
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

export { CashFlowTable }
