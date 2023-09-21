import {FC, useLayoutEffect, useMemo} from 'react'
import {PageTitle, useLayout} from '../../../_metronic/layout/core'
import {KTCard} from '../../../_metronic/helpers'
import {ColumnInstance, Row, useTable} from 'react-table'
import {orderListColumns} from './table/columns/_columns'
import {ORDER, Order} from '../book-order/core/_models'
import {ModalProvider} from '../order/core/_ModalProvider'

const OrderListPage: FC = () => {
  const columns = useMemo(() => orderListColumns, [])
  const {updateConfig, config} = useLayout()
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: ORDER,
  })

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
        sidebar: {
          ...config.app?.sidebar,
          default: {
            ...config.app?.sidebar?.default,
            minimize: {
              ...config.app?.sidebar?.default?.minimize,
              desktop: {
                ...config.app?.sidebar?.default?.minimize?.desktop,
                default: true,
              },
            },
          },
        },
      },
    })
  }, [])

  return (
    <>
      <ModalProvider>
        <KTCard>
          <div className='table-responsive'>
            <table
              id='kt_table_users'
              className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
              {...getTableProps()}
            >
              <thead>
                <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                  {headers.map((column: ColumnInstance<Order>) => (
                    <>{column.render('Header')}</>
                  ))}
                </tr>
              </thead>
              <tbody className='text-gray-600 fw-bold' {...getTableBodyProps()}>
                {rows.length > 0 ? (
                  rows.map((row: Row<Order>, i) => {
                    prepareRow(row)
                    return (
                      <tr {...row.getRowProps()} key={`tbody-tr-${row.index}-${row.id}`}>
                        {row.cells.map((cell) => {
                          return <>{cell.render('Cell')}</>
                        })}
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={7}>
                      <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                        No matching records found
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const OrderListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Order List</PageTitle>
      <OrderListPage />
    </>
  )
}

export default OrderListWrapper
