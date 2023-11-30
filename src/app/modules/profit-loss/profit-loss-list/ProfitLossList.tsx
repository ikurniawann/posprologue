import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { profitLossColumns } from './table/columns/_columns'
import { ProfitLossListToolbar } from './components/header/ProfitLossListToolbar'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { ProfitLossListLoading } from './components/loading/ProfitLossListLoading'
import { ProfitLoss } from '../core/_models'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'

const ProfitLossListPage: FC = () => {
  // const columns = useMemo(() => outletColumns, [])
  // const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
  //   columns,
  //   data: ProfitLossDummyState,
  // })
  const profitLosss = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => profitLosss, [profitLosss])
  const columns = useMemo(() => profitLossColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            {/* <ProfitLossSearchComponent /> */}
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<ProfitLossListToolbar />}
              {/* {<ProfitLossListFilter />} */}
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
                    {headers.map((column: ColumnInstance<ProfitLoss>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </tr>
                </thead>
                <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    rows.map((row: Row<ProfitLoss>, i) => {
                      prepareRow(row)
                      const profitLoss = profitLosss[i];
                      const last = (i === (profitLosss || []).length - 1)

                      const sumDebit = !last? 0 : profitLosss?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_debit!, 0);
                      const sumCredit = !last? 0 : profitLosss?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_credit!, 0);
                      const sumBalance = !last? 0 : profitLosss?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_balance!, 0);

                      return <>
                        <td className='fw-bold'>
                        <span className='col-12'>{`${profitLoss.name?.en}`}</span>
                        </td>
                        <CustomRow row={row} key={`row-${i}-${row.id}`} />
                        <tr>
                          <td style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>{`Total ${profitLoss.name?.en}`}
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    profitLoss.total_balance || 0
                                  }
                                />
                              </IntlProvider>
                            </span>
                          </td>
                        </tr>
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
        </KTCard>
      </ModalProvider>
    </>
  )
}

const ProfitLossListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Profit & Loss</PageTitle>
            <ProfitLossListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default ProfitLossListWrapper
