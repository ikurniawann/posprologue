import { KTCardBody } from '@/_metronic/helpers'
import { useEffect, useMemo } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { useTable, ColumnInstance, Row } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { ProfitLoss, ProfitLossParsed } from '../../core/_models'
import { ProfitLossListLoading } from '../components/loading/ProfitLossListLoading'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { profitLossColumns } from './columns/_columns'
import { useProfitLoss } from '../../core/RequestProvider'

const ProfitLossTable = () => {
  const { setIncome } = useProfitLoss()
  const profitLosss = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const categoryList = ['INCOME',
    'Cost',
    'Labor Cost and Related Expense',
    'Operating Expenses',
    'Non Operating Income',
    'Non Operating Expenses'
  ]
  const uniqueCategories = Array.from(new Set(categoryList));

  const parsingList = uniqueCategories?.map((item) => {

    let filtered = profitLosss?.filter(e =>
      (e.category?.assets_liability?.toLowerCase() === item?.toLowerCase() ||
        e.category?.category_name?.en?.toLowerCase() === (item === 'Cost' ? 'Cost of Sales' : item)?.toLowerCase()
      ) &&
      e.category?.category_name?.en !== 'Income' &&
      e.category?.category_name?.en !== 'Non Operating Other Income' &&
      e.category?.category_name?.en !== 'Non Operating Income'
    )

    if (item === 'Operating Expenses' ||
      item === 'Non Operating Income' ||
      item === 'Labor Cost and Related Expense' ||
      item === 'Non Operating Expenses') {
      filtered = profitLosss?.filter(e =>
        (e.category?.parent_data?.parent_name?.en?.toLowerCase() === item?.toLowerCase() ||
          e.category?.category_name?.en?.toLowerCase() === (item === 'Non Operating Income' ? 'Non Operating Other Income' : item)?.toLowerCase()) &&
        e.category?.category_name?.en !== 'Operating Expenses' &&
        e.category?.category_name?.en !== 'Labor Cost and Related Expense' &&
        e.category?.category_name?.en !== 'Non Operating Expenses'
      )
    }

    const total_liability = filtered.reduce((accumulator, currentValue) => accumulator + currentValue.total_balance_category!, 0)
    const label_total = item === 'Cost' ? 'Gross Margin' :
      item === 'Operating Expenses' ? 'Gross Operating Profit (EBITDA)' :
        item === 'Non Operating Expenses' ? 'Nett Profit / Loss' : ''

    return {
      assets_liability: item,
      data: item === 'Labor Cost and Related Expense'? filtered.reverse() : filtered,
      total_liability: total_liability,
      label_total: label_total
    }
  })
  const data = useMemo(() => parsingList, [parsingList])
  const columns = useMemo(() => profitLossColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

  const totalIncome = parsingList?.find(e =>
    e.assets_liability === 'INCOME'
  )?.total_liability ?? 0;

  const totalCost = parsingList?.find(e =>
    e.assets_liability === 'Cost'
  )?.total_liability ?? 0;

  const totalLaborCostandRelatedExpense = parsingList?.find(e =>
    e.assets_liability === 'Labor Cost and Related Expense'
  )?.total_liability ?? 0;

  const totalOperatingExpense = parsingList?.find(e =>
    e.assets_liability === 'Operating Expenses'
  )?.total_liability ?? 0;

  const totalNonOperatingIncome = parsingList?.find(e =>
    e.assets_liability === 'Non Operating Income'
  )?.total_liability ?? 0;

  const totalNonOperatingExpenses = parsingList?.find(e =>
    e.assets_liability === 'Non Operating Expenses'
  )?.total_liability ?? 0;
  
  
  let grossMargin = totalIncome - totalCost
  const percentGrossMarginMain = (grossMargin / totalIncome) * 100
  let grossOperatingProfit = grossMargin - totalLaborCostandRelatedExpense - totalOperatingExpense
  const percentGrossOperatingProfitMain = (grossOperatingProfit / totalIncome) * 100
  let netProfitLoss = (grossOperatingProfit + totalNonOperatingIncome) - totalNonOperatingExpenses
  const percentNetProfitLossMain = (netProfitLoss / totalIncome) * 100
  
  grossMargin = isNaN(grossMargin)? 0 : grossMargin
  const percentGrossMargin = isNaN(percentGrossMarginMain)? 0 : percentGrossMarginMain
  grossOperatingProfit = isNaN(grossOperatingProfit)? 0 : grossOperatingProfit
  const percentGrossOperatingProfit = isNaN(percentGrossOperatingProfitMain)? 0 : percentGrossOperatingProfitMain
  netProfitLoss = isNaN(netProfitLoss)? 0 : netProfitLoss
  const percentNetProfitLoss = isNaN(percentNetProfitLossMain)? 0 : percentNetProfitLossMain

  useEffect(
    () => {
      setIncome(totalIncome)
    },
    [setIncome, totalIncome]
  )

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
              {headers.map((column: ColumnInstance<ProfitLossParsed>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<ProfitLossParsed>, i) => {
                prepareRow(row)
                const profitLoss = parsingList[i];

                const assets_liability = profitLoss.assets_liability ?? ''
                const last = (i === (parsingList || []).length - 1)
                let total = 0
                let totalPercent = 0

                if (profitLoss.label_total === 'Gross Margin') {
                  total = grossMargin
                  totalPercent = percentGrossMargin
                } else if (profitLoss.label_total === 'Gross Operating Profit (EBITDA)') {
                  total = grossOperatingProfit
                  totalPercent = percentGrossOperatingProfit
                } else if (profitLoss.label_total === 'Nett Profit / Loss') {
                  total = netProfitLoss
                  totalPercent = percentNetProfitLoss
                }

                return <>
                  <td className={`fw-bold ${assets_liability !== 'INCOME'? 'pt-15' : ''}`}>
                    <span className='col-12 h4'>{`${assets_liability ?? ''}`}</span>
                  </td>
                  <td className={`fw-bold ${assets_liability !== 'INCOME'? 'pt-15' : ''}`}>
                    <span className={profitLoss?.total_liability! < 0 ? 'h4 text-danger' : 'h4'}>
                      <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            profitLoss?.total_liability || 0
                          }
                        />
                      </IntlProvider>
                    </span>
                  </td>
                  <CustomRow row={row} key={`row-${i}-${row.id}`} />
                  {profitLoss?.label_total &&
                    <tr>
                      <td style={{ paddingLeft: '1.9rem' }}>
                        <span className='h4 text-primary'>{profitLoss.label_total}</span>
                      </td>
                      <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                        <span className={total! < 0 ? 'h4 text-danger' : 'h4 text-primary'}>
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                total || 0
                              }
                            />
                          </IntlProvider>
                        </span>
                        <span
                          className={total! < 0 ? 'h4 text-danger' : 'h4 text-primary'}
                          style={{ paddingLeft: '0.75rem' }}>
                          {Number(totalPercent === Infinity? 0 : totalPercent).toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  }
                  {/* {last &&
                          <tr>
                            <td style={{ paddingLeft: '0.75rem' }}>
                              <span className='h5'>{`Total Liability & Equity`}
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
                          </tr>} */}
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
      {isLoading && <ProfitLossListLoading />}
    </KTCardBody>
  )
}

export { ProfitLossTable }
