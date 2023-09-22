import {FC, useLayoutEffect, useMemo, useState} from 'react'
import {PageTitle, useLayout} from '../../../_metronic/layout/core'
import {KTCard, KTIcon} from '../../../_metronic/helpers'
import {ColumnInstance, Row, useTable} from 'react-table'
import {orderListColumns} from './table/columns/_columns'
import {ORDER, Order} from '../book-order/core/_models'
import {ModalProvider} from '../order/core/_ModalProvider'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'
import {Dropdown1} from '../../../_metronic/partials'

const OrderListPage: FC = () => {
  const columns = useMemo(() => orderListColumns, [])
  const {updateConfig, config} = useLayout()
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: ORDER,
  })
  const daterangepickerButtonClass = 'btn-color-gray-700 btn-active-color-primary'

  const [selectedDate, setSelectedDate] = useState(moment())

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
        <KTCard className='p-7'>
          <div className='d-flex flex-row justify-content-between align-items-end mb-5'>
            <button className='btn btn-primary btn-sm' style={{height: 'max-content'}}>
              Tambah Reservasi
            </button>
            <div className='d-flex flex-column gap-2'>
              <h3 className='text-end'>{selectedDate?.format('DD MMMM yyyy')}</h3>
              <div className='d-flex flex-row justify-content-end gap-2'>
                <select
                  id='room_type'
                  className='form-select form-select-solid'
                  aria-label='Select example'
                  placeholder='Filter by Status'
                >
                  <option value='1' selected>
                    Unassigned
                  </option>
                  <option value='2'>Assigned</option>
                  <option value='3'>Expired</option>
                  <option value='4'>Perlu Konfirmasi</option>
                </select>
                <select
                  id='room_type'
                  className='form-select form-select-solid'
                  aria-label='Select example'
                  placeholder='Order By'
                >
                  <option value='1' selected>
                    Tanggal
                  </option>
                  <option value='2'>Treatment</option>
                </select>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
                  }}
                  onCallback={(start) => {
                    setSelectedDate(start)
                  }}
                >
                  <button
                    type='button'
                    title='This week'
                    aria-pressed='false'
                    className='fc-today-button fc-button fc-button-primary mx-3 h-100'
                    // onClick={() => props.onNavigate('TODAY')}
                  >
                    today
                  </button>
                </DateRangePicker>
                <div className='fc-button-group btn-group'>
                  <button
                    type='button'
                    title='Previous week'
                    aria-pressed='false'
                    className='fc-prev-button btn btn-secondary px-5 py-2'
                    // onClick={() => props.onNavigate('PREV')}
                  >
                    <span className='bi fs-3 bi-chevron-left' style={{marginTop: '4px'}} />
                  </button>
                  <button
                    type='button'
                    title='Next week'
                    aria-pressed='false'
                    className='fc-next-button btn btn-secondary px-5 py-2'
                    // onClick={() => props.onNavigate('NEXT')}
                  >
                    <span className='bi fs-3 bi-chevron-right' style={{marginTop: '4px'}} />
                  </button>
                </div>
              </div>
            </div>
          </div>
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
