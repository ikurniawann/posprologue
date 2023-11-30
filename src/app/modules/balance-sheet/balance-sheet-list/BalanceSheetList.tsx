import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { balanceSheetColumns } from './table/columns/_columns'
import { BalanceSheetListToolbar } from './components/header/BalanceSheetListToolbar'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { BalanceSheetListLoading } from './components/loading/BalanceSheetListLoading'
import { BalanceSheet } from '../core/_models'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'

const BalanceSheetListPage: FC = () => {
  // const columns = useMemo(() => outletColumns, [])
  // const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
  //   columns,
  //   data: BalanceSheetDummyState,
  // })
  const balanceSheets = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => balanceSheets, [balanceSheets])
  const columns = useMemo(() => balanceSheetColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            {/* <BalanceSheetSearchComponent /> */}
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<BalanceSheetListToolbar />}
              {/* {<BalanceSheetListFilter />} */}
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

                      const sumDebit = !last? 0 : balanceSheets?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_debit!, 0);
                      const sumCredit = !last? 0 : balanceSheets?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_credit!, 0);
                      const sumBalance = !last? 0 : balanceSheets?.reduce((accumulator, currentValue) => accumulator + currentValue?.total_balance!, 0);

                      return <>
                        <tr>
                        <td className='fw-bold'>
                        <span className='col-12'>{`Assets`}</span>
                        </td>
                        </tr>
                        <td className='fw-bold'>
                        <span className='col-12'>{`${balanceSheet.name?.en}`}</span>
                        </td>
                        <CustomRow row={row} key={`row-${i}-${row.id}`} />
                        <tr>
                          <td style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>{`Total ${balanceSheet.name?.en}`}
                            </span>
                          </td>
                          <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                            <span className='h5'>
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    balanceSheet.total_balance || 0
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
            {isLoading && <BalanceSheetListLoading />}
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const BalanceSheetListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Balance Sheet</PageTitle>
            <BalanceSheetListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default BalanceSheetListWrapper
