import {FC, useEffect, useMemo, useState} from 'react'
import {PageTitle} from '@/_metronic/layout/core'
import {KTCard} from '@/_metronic/helpers'
import {orderListColumns} from './table/columns/_columns'
import {ModalProvider} from '../order/core/_ModalProvider'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {OrderTable} from './table/OrderTable'
import {QueryRequestProvider, useQueryRequest} from './core/QueryRequestProvider'
import {QueryResponseProvider, useQueryResponse} from './core/QueryResponseProvider'
import {ListViewProvider} from './core/ListViewProvider'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {initialFilter} from './core/_models'
import {BookOrderProvider, useBookOrder} from '../book-order/core/BookOrderProvider'
import {FormStateProvider} from '../order/core/FormStateProvider'
import {OutletListModal} from '../book-order/components/OutletListModal'
import {BookingFormModal} from '../book-order/components/BookingFormModal'
import {OrderAssignProvider, useOrderAssign} from './core/OrderAssignProvider'
import {AssignTherapistModal} from '../book-order/components/AssignTherapistModal'

const OrderListPage: FC = () => {
  const [selectedDate, setSelectedDate] = useState(moment())
  const [showNewReservation, setShowNewReservation] = useState<boolean>(false)
  const [showSelectOutlet, setShowSelectOutlet] = useState<boolean>(false)

  const {updateOutlet, outlet} = useBookOrder()
  const {selectedOrder, showAssignTherapist, setShowAssignTherapist} = useOrderAssign()

  const {updateState, state} = useQueryRequest()
  const {refetch} = useQueryResponse()

  // useEffect(() => {
  //   if (selectedDate) {

  //   }
  // }, [])

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='d-flex flex-row justify-content-between align-items-end mb-5 px-7'>
            <button
              className='btn btn-primary btn-sm'
              style={{height: 'max-content'}}
              onClick={() => setShowSelectOutlet(true)}
            >
              Tambah Reservasi
            </button>
            <div className='d-flex flex-column gap-2'>
              <h3 className='text-end'>{selectedDate?.format('DD MMMM yyyy')}</h3>
              <div className='d-flex flex-row justify-content-end gap-2'>
                <div style={{minWidth: 150}}>
                  <DropdownSelect
                    onChange={(newValue) => {
                      updateState({
                        filter: {
                          ...state.filter,
                          status_booking: newValue?.value,
                          set_status_booking: Boolean(newValue),
                        },
                        ...updateState,
                      })
                    }}
                    defaultValue={{label: 'All', value: ''}}
                    options={[
                      {
                        label: 'All',
                        value: '',
                      },
                      {
                        label: 'Unassigned',
                        value: 'unassign',
                      },
                      {
                        label: 'Assigned',
                        value: 'assigned',
                      },
                    ]}
                  />
                </div>
                {/* <select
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
                </select> */}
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
                    updateState({
                      filter: {
                        ...state.filter,
                        booking_date: start.format('yyyy-MM-DD'),
                        set_booking_date: true,
                      },
                      ...updateState,
                    })
                  }}
                >
                  <button
                    type='button'
                    title='This week'
                    aria-pressed='false'
                    className='fc-today-button fc-button fc-button-primary mx-3 h-100'
                    style={{
                      width: 'max-content',
                      whiteSpace: 'nowrap',
                    }}
                    // onClick={() => props.onNavigate('TODAY')}
                  >
                    {selectedDate ? selectedDate.format('DD MMMM yyyy') : 'today'}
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
          <OrderTable />
          {/* <div className='table-responsive'>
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
              <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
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
          </div> */}
        </KTCard>

        <OutletListModal
          show={showSelectOutlet}
          closeModal={() => setShowSelectOutlet(false)}
          onSelect={(data) => {
            setShowSelectOutlet(false)
            updateOutlet(data)
            setShowNewReservation(true)
            // setRequest({
            //   ...request,
            //   filter: {
            //     ...request.filter,
            //     set_outlet_guid: Boolean(data),
            //     outlet_guid: data?.outlet_guid,
            //   },
            // })
          }}
        />

        <BookingFormModal
          show={showNewReservation}
          closeModal={() => setShowNewReservation(false)}
          outlet_id={outlet?.outlet_guid || ''}
          onSuccess={() => {
            setShowNewReservation(false)
            refetch()
            updateState({page: 1, ...updateState})
          }}
        />

        <AssignTherapistModal
          show={showAssignTherapist}
          closeModal={() => setShowAssignTherapist(false)}
          order={selectedOrder}
        />
      </ModalProvider>
    </>
  )
}

const OrderListWrapper: FC = () => {
  return (
    <BookOrderProvider>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <FormStateProvider>
              <OrderAssignProvider>
                <OrderListPage />
              </OrderAssignProvider>
            </FormStateProvider>
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </BookOrderProvider>
  )
}

export default OrderListWrapper
