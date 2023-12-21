import { KTCardBody } from '@/_metronic/helpers'
import { useMemo } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { useTable, ColumnInstance, Row } from 'react-table'
import { useQueryResponseData, useQueryResponseLoading } from '../../core/QueryResponseProvider'
import { ProfitLoss } from '../../core/_models'
import { ProfitLossListLoading } from '../components/loading/ProfitLossListLoading'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'
import { profitLossColumns } from './columns/_columns'

const ProfitLossTable = () => {
  const profitLosss = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => profitLosss, [profitLosss])
  const columns = useMemo(() => profitLossColumns, [])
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

                const sumBalance = !last ? 0 : profitLoss.accounts?.reduce((accumulator, currentValue) => accumulator + currentValue?.balance!, 0);

                return <>
                  <td className='fw-bold'>
                    <span className='col-12'>{`${profitLoss.category?.category_name?.en ?? ''}`}</span>
                  </td>
                  <CustomRow row={row} key={`row-${i}-${row.id}`} />
                  <tr>
                    <td style={{ paddingLeft: '0.75rem' }}>
                      <span className='h5'>{`Total ${profitLoss.category?.category_name?.en ?? ''}`}
                      </span>
                    </td>
                    <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
                      <span className='h5'>
                        <IntlProvider locale='id'>
                          <FormattedNumber
                            value={
                              sumBalance || 0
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
  )
}

export { ProfitLossTable }
