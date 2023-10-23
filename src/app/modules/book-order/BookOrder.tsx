'use client'

import {FC, useEffect, useState} from 'react'
import {Calendar as BigCalendar, Views, momentLocalizer} from 'react-big-calendar'
import withDragDrop from 'react-big-calendar/lib/addons/dragAndDrop'
import {EventItem, ORDER, Order} from './core/_models'
import moment from 'moment'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {AssignTherapistModal} from './components/AssignTherapistModal'
import {BookingFormModal} from './components/BookingFormModal'
import {ModalProvider} from '../order/core/_ModalProvider'
import {OutletListModal} from './components/OutletListModal'
import {useQuery} from 'react-query'
import {BookingOrder, initialFilter} from '../order-list/core/_models'
import {getBookingOrders} from '../order-list/core/_requests'
import {getOutlets} from '../outlet/core/_requests'
import {Outlet} from '../outlet/core/_models'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {Employee} from '../human-resources/employee/core/_models'
import {getEmployees} from '../human-resources/employee/core/_requests'
import {initialFilter as initialFilterEmployee} from '../human-resources/employee/core/_models'

const DnDCalendar = withDragDrop<EventItem>(BigCalendar)

const momentToday = moment().format('yyyy-MM-DD')
export const EVENTS: EventItem[] = [
  {
    start: moment(`${momentToday}T09:00:00`).toDate(),
    end: moment(`${momentToday}T10:00:00`).toDate(),
    data: {
      appoinment: {
        id: 1,
        status: 'In Room',
        treatments: ['Foot Scrub - Masker', 'Body Massage'],
        room: '702',
      },
    },
    color: 'blue',
    isDraggable: true,
    resourceId: 1,
  },
  {
    start: moment(`${momentToday}T10:30:00`).toDate(),
    end: moment(`${momentToday}T11:00:00`).toDate(),
    data: {
      appoinment: {
        id: 2,
        status: 'CI',
        treatments: ['Body Massage'],
        room: '703',
      },
    },
    color: 'red',
    isDraggable: true,
    isResizable: true,
    resourceId: 2,
  },
]

const BookOrderPage: FC = () => {
  const [events, setEvents] = useState(EVENTS)
  const [currentDate, setCurrentDate] = useState(moment())
  const [showNewReservation, setShowNewReservation] = useState<boolean>(false)
  const [showAssignTherapist, setShowAssignTherapist] = useState<boolean>(false)
  const [selectedOrder, setSelectedOrder] = useState<BookingOrder | undefined>(undefined)
  const [showSelectOutlet, setShowSelectOutlet] = useState(false)
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | undefined>({
    guid: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
    name: 'Spa Alaya Sudirman',
  })
  const [request, setRequest] = useState(initialFilter)
  const [therapist, setTherapist] = useState<Array<Employee>>([])

  useEffect(() => {
    const orders = ORDER.map((order) => {
      const startTime = moment(order.booking_date, 'yyyy-MM-DD HH:mm:ss')
      const totalDuration = order.treatment.reduce(
        (partialSum, a) => partialSum + (a.duration || 0),
        0
      )
      const endTime = moment(order.booking_date, 'yyyy-MM-DD HH:mm:ss')
      endTime.add(totalDuration, 'minutes')
      return {
        start: startTime.toDate(),
        end: endTime.toDate(),
        isDraggable: false,
        isResizable: false,
        resourceId: order.id,
        color: order.color,
        data: {
          appoinment: {
            treatments: order.treatment?.map((x) => x.name),
            room: order.room_type === 'cabin' ? 'Cabin' : 'In Room',
          },
        },
      } as EventItem
    })
    setEvents(orders)
  }, [])

  useEffect(() => {
    if (selectedOrder) {
      setShowAssignTherapist(true)
    }
  }, [selectedOrder])

  useEffect(() => {
    if (!showAssignTherapist) {
      setSelectedOrder(undefined)
    }
  }, [showAssignTherapist])

  // useEffect(() => {
  //   if (selectedOutlet) {
  //     refetch()
  //   }
  // }, [selectedOutlet])

  const {data, refetch, isLoading} = useQuery(
    `${QUERIES.ORDER_LIST}-${JSON.stringify(request)}`,
    () => {
      return getBookingOrders({
        ...request,
        filter: {
          ...request.filter,
          set_status_booking: true,
          status_booking: 'unassign',
          set_outlet_guid: Boolean(selectedOutlet),
          outlet_guid: selectedOutlet?.guid,
        },
      })
    },
    {
      cacheTime: 0,
      keepPreviousData: false,
      refetchOnWindowFocus: false,
    }
  )

  useEffect(() => {
    if (data) {
      // check count
      if ((data?.response?.data?.length || 0) < (data?.response?.total_data || 0)) {
        setRequest({...request, limit: data?.response?.total_data})
      }
    }
  }, [data])

  const fetchEmployees = async (limit = 10) => {
    try {
      const res = await getEmployees({
        ...initialFilterEmployee,
        filter: {
          ...initialFilterEmployee.filter,
          // outlet_guid: selectedOutlet?.guid,
          // set_outlet_guid: true
        },
        limit,
      })

      if (res?.response?.code === RESP.SUCCESS) {
        if ((res?.response?.total_data || 0) > (res?.response?.data?.length || 0)) {
          fetchEmployees(res?.response?.total_data)
          return
        }
        setTherapist(res?.response?.data || [])
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  return (
    <ModalProvider>
      <>
        <div className='row pb-5'>
          <div className='col-3'>
            <button
              className='btn btn-primary btn-sm mb-5 w-100'
              onClick={() => setShowNewReservation(true)}
            >
              Tambah Reservasi
            </button>
          </div>
          <div className='col-9'>
            <div
              className='d-flex flex-row justify-content-end align-items-center gap-2 cursor-pointer'
              onClick={() => setShowSelectOutlet(true)}
            >
              <h3>{selectedOutlet?.name}</h3>
              <i className='fa fa-location-dot fs-3 mb-1'></i>
            </div>
          </div>
          <div className='col-3'>
            <div className='card h-100 p-4'>
              <div className='d-flex flex-row gap-3'>
                <h4>Unassigned Order</h4>
                <span className='badge badge-circle badge-danger'>
                  {data?.response?.total_data}
                </span>
              </div>
              <div className='d-flex flex-row align-items-center border mt-3 rounded'>
                <div className='d-flex align-items-center position-relative w-100'>
                  <KTIcon iconName='magnifier' className='fs-3 position-absolute ms-3' />
                  <input
                    type='text'
                    id='kt_filter_search'
                    className='form-control form-control-white form-control-sm form-control-flush w-100 ps-10'
                    placeholder='Search'
                  />
                </div>
                <div>
                  <button
                    className='btn btn-icon'
                    data-kt-menu-trigger='click'
                    data-kt-menu-placement='bottom-end'
                  >
                    <KTIcon iconName='filter' className='fs-3 text-muted' />
                  </button>
                  <div
                    className='menu menu-sub menu-sub-dropdown w-250px w-md-300px'
                    data-kt-menu='true'
                  >
                    <div className='px-7 py-5'>
                      <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='h-100 position-relative overflow-y-auto mt-3'>
                <div className='mh-100 w-100 position-absolute overflow-auto'>
                  {data?.response?.data?.map((x: BookingOrder) => {
                    const rawStartTime = moment(x.booking_date)
                    const startTime = rawStartTime.format('HH:mm')
                    // const totalDuration = x.treatment.reduce(
                    //   (partialSum, a) => partialSum + (a.duration || 0),
                    //   0
                    // )
                    const endTime = rawStartTime.add(60, 'minutes').format('HH:mm')
                    return (
                      <div
                        key={x.guid}
                        className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3'
                      >
                        <div className='d-flex flex-column'>
                          <span className='text-gray-400 fw-semibold mb-1'>
                            {moment(x.booking_date).format('DD MMMM yyyy')}
                          </span>
                          <h4 className='text-gray-800 fw-bold text-hover-primary mb-1'>
                            {startTime} - {endTime}
                          </h4>
                          <span>{x.type_facility === 'cabin' ? 'Cabin' : 'In Room'}</span>
                        </div>
                        <button
                          className='btn btn-secondary btn-sm'
                          style={{height: 'max-content'}}
                          onClick={() => {
                            setSelectedOrder(x)
                          }}
                        >
                          Assign
                        </button>
                      </div>
                    )
                  })}
                  {isLoading && (
                    <div className='d-flex justify-content-center'>
                      <div className='spinner-border' role='status'>
                        <span className='visually-hidden'>Loading...</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className='col-9'>
            <div className='w-100 card p-6'>
              <div style={{position: 'relative', height: '600px', overflow: 'auto'}}>
                <DnDCalendar
                  events={events}
                  resources={therapist?.map((x) => ({
                    id: x.guid,
                    title: x.fullname,
                    image: x.url_profile_picture,
                  }))}
                  draggableAccessor={(event) => !!event.isDraggable}
                  resizableAccessor={'isResizable'}
                  localizer={momentLocalizer(moment)}
                  defaultView={Views.DAY}
                  date={currentDate?.toDate()}
                  showAllEvents
                  views={[Views.DAY]}
                  onSelectEvent={(item) => {
                    // const order = ORDER.find((x) => x.id === item.resourceId)
                    // setSelectedOrder(order)
                  }}
                  eventPropGetter={(event) => {
                    return {
                      style: {
                        color: '#252f4a',
                        backgroundColor: event.color,
                      },
                    }
                  }}
                  components={{
                    toolbar: (props: any) => {
                      return (
                        <div className='fc-header-toolbar fc-toolbar fc-direction-ltr mb-3'>
                          <div className='row w-100'>
                            <div className='col-6'>
                              <h3>Jadwal Terapis</h3>
                            </div>
                            <div className='col-6'>
                              <h3 className='fc-toolbar-title text-end'>{props?.label}</h3>
                            </div>
                            <div className='col-12'>
                              <div className='d-flex flex-row justify-content-between align-items-center'>
                                <div className='d-flex flex-row gap-3'>
                                  <span className='badge badge-danger'>
                                    <b className='me-3'>3</b> Order Expired
                                  </span>
                                  <span className='badge badge-warning'>
                                    <b className='me-3'>5</b> Order Perlu Konfirmasi
                                  </span>
                                  <span className='badge badge-success'>
                                    <b className='me-3'>3</b> In Treatment
                                  </span>
                                </div>
                                <div className='d-flex flex-row gap-3'>
                                  <select
                                    className='form-select form-select-sm form-select-solid'
                                    data-control='select2'
                                    data-placeholder='Latest'
                                    data-hide-search='true'
                                    placeholder='Filter'
                                  >
                                    <option value='0'>All</option>
                                    <option value='1'>Order Perlu Konfirmasi</option>
                                    <option value='2'>In Treatment</option>
                                    <option value='3'>Order Expired</option>
                                  </select>
                                  <div className='d-flex flex-row gap-2'>
                                    <DateRangePicker
                                      initialSettings={{
                                        singleDatePicker: true,
                                        showDropdowns: true,
                                        startDate: moment().format('MM/dd/yyyy'),
                                      }}
                                      onCallback={(start) => {
                                        setCurrentDate(start)
                                      }}
                                    >
                                      <button
                                        type='button'
                                        title='This week'
                                        aria-pressed='false'
                                        className='fc-today-button fc-button fc-button-primary mx-3'
                                        onClick={() => props.onNavigate('TODAY')}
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
                                        onClick={() => props.onNavigate('PREV')}
                                      >
                                        <span
                                          className='bi fs-3 bi-chevron-left'
                                          style={{marginTop: '4px'}}
                                        />
                                      </button>
                                      <button
                                        type='button'
                                        title='Next week'
                                        aria-pressed='false'
                                        className='fc-next-button btn btn-secondary px-5 py-2'
                                        onClick={() => props.onNavigate('NEXT')}
                                      >
                                        <span
                                          className='bi fs-3 bi-chevron-right'
                                          style={{marginTop: '4px'}}
                                        />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    },
                    resourceHeader: (props: any) => {
                      const {resource} = props
                      return (
                        <div className='py-2 d-flex flex-column align-items-center gap-2'>
                          <div className='symbol symbol-50px symbol-circle'>
                            <div
                              className='symbol-label'
                              style={{
                                backgroundImage: `url(${resource?.image})`,
                              }}
                            ></div>
                          </div>
                          <span>{props.label}</span>
                        </div>
                      )
                    },
                    day: {
                      event: (props: any) => {
                        console.log(props)
                        return (
                          <div>
                            <p>
                              <b>{props.event?.data?.appoinment?.status}</b>
                              <span className='ms-3'>{props.event?.data?.appoinment?.room}</span>
                            </p>
                            <ul>
                              {props.event?.data?.appoinment?.treatments?.map((tr) => (
                                <li key={tr}>{tr}</li>
                              ))}
                            </ul>
                          </div>
                        )
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <AssignTherapistModal
          show={showAssignTherapist}
          closeModal={() => setShowAssignTherapist(false)}
          order={selectedOrder || undefined}
          therapist={therapist}
        />
        <BookingFormModal
          show={showNewReservation}
          closeModal={() => setShowNewReservation(false)}
          outlet_id={selectedOutlet?.guid || ''}
          onSuccess={() => {
            setShowNewReservation(false)
            refetch()
            // setRequest({...request, page: 1})
          }}
        />
        <OutletListModal
          show={showSelectOutlet}
          closeModal={() => setShowSelectOutlet(false)}
          onSelect={(data) => {
            setShowSelectOutlet(false)
            setSelectedOutlet(data)
            setRequest({
              ...request,
              filter: {
                ...request.filter,
                set_outlet_guid: Boolean(data),
                outlet_guid: data?.guid,
              },
            })
          }}
        />
      </>
    </ModalProvider>
  )
}

const BookOrderWrapper = () => {
  return (
    <>
      <BookOrderPage />
    </>
  )
}

export default BookOrderWrapper
