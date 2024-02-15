import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { GeneralLedgerSearchComponent } from './components/header/GeneralLedgerSearchComponent'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { generalLedgerColumns } from './table/columns/_columns'
import { GeneralLedgerListToolbar } from './components/header/GeneralLedgerListToolbar'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { GeneralLedgerListLoading } from './components/loading/GeneralLedgerListLoading'
import { GeneralLedger } from '../core/_models'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'

const GeneralLedgerListPage: FC = () => {
  // const columns = useMemo(() => outletColumns, [])
  // const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
  //   columns,
  //   data: GeneralLedgerDummyState,
  // })
  const generalLedgers = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => generalLedgers, [generalLedgers])
  const columns = useMemo(() => generalLedgerColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            {/* <GeneralLedgerSearchComponent /> */}
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<GeneralLedgerListToolbar />}
              {/* {<GeneralLedgerListFilter />} */}
              {/* end::Group actions */}
              {/* begin::Add user */}
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
          <KTCardBody className='py-4'>
            <div className='table-responsive'>
              <table
                id='kt_table_transaction_history'
                className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                {...getTableProps()}
              >
                <thead>
                  <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                    {headers.map((column: ColumnInstance<GeneralLedger>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </tr>
                </thead>
                <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    rows.map((row: Row<GeneralLedger>, i) => {
                      prepareRow(row)
                      const generalLedger = generalLedgers[i];
                      const last = (i === (generalLedgers || []).length - 1)

                      const categoryData = generalLedger.category_data?.normal_balance
                      const sumDebit = !last? 0 : generalLedgers?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_debit!, 0)
                      const sumCredit = !last? 0 : generalLedgers?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_credit!, 0)
                      // const sumBalance = !last? 0 : generalLedgers?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_balance!, 0)

                      const sumBalance =  categoryData === 1? generalLedger?.total_debit! - generalLedger?.total_credit! : generalLedger?.total_credit! - generalLedger?.total_debit!

                      return <>
                        <td className='fw-bold'>
                          <span className='h5'>{`(${generalLedger.account_code}) ${generalLedger.name?.en}`}</span>
                        </td>
                        <tr>
                          <td />
                          <td />
                          <td />
                          <td style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>Beginning Balance</span>
                          </td>
                          <td/>
                          <td/>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className={(generalLedger?.beginning_balance || 0) < 0?'h5 text-danger' : 'h5'}>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    generalLedger?.beginning_balance || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                        </tr>
                        <CustomRow row={row} key={`row-${i}-${row.id}`} />
                        <tr>
                          <td />
                          <td />
                          <td />
                          <td style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>{`((${generalLedger.account_code}) ${generalLedger.name?.en})`} | Ending Balance
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    generalLedger.total_debit || 0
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
                                    generalLedger.total_credit || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className={(generalLedger?.ending_balance || 0) < 0?'h5 text-danger' : 'h5'}>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    generalLedger?.ending_balance || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                        </tr>
                        {last &&
                          <tr>
                            <td />
                            <td />
                            <td />
                            <td style={{ paddingLeft: '0.75rem' }}>
                              <span className='h5'>{`Grand Total`}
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
            {isLoading && <GeneralLedgerListLoading />}
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const GeneralLedgerListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>General Ledger</PageTitle>
            <GeneralLedgerListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default GeneralLedgerListWrapper
