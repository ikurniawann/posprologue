'use client'

import {FC, useEffect, useMemo, useState} from 'react'
import {Calendar as BigCalendar, Views, momentLocalizer} from 'react-big-calendar'
import withDragDrop from 'react-big-calendar/lib/addons/dragAndDrop'
import {EventItem, ORDER, Order, OutletWithStatus} from './core/_models'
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
import UnAssignedOrder from './components/UnAssignedOrder'
import {BookOrderProvider, useBookOrder} from './core/BookOrderProvider'
import {UnAssignedOrderProvider, useUnassignedOrder} from './core/UnAssignedOrderProvider'
import {AssignedOrderProvider, useAssignedOrder} from './core/AssignedOrderProvider'
import {Spinner} from 'react-bootstrap'
import {useAuth} from '../auth'
import {capitalizeEachWord} from '@/app/utils'
import {FormStateProvider} from '../order/core/FormStateProvider'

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
    resourceId: '1',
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
    resourceId: '2',
  },
]

const BookOrderPage: FC = () => {
  const {currentUser} = useAuth()
  const [events, setEvents] = useState([])
  const [currentDate, setCurrentDate] = useState(moment())
  const [showNewReservation, setShowNewReservation] = useState<boolean>(false)
  const [showAssignTherapist, setShowAssignTherapist] = useState<boolean>(false)
  const [selectedOrder, setSelectedOrder] = useState<BookingOrder | undefined>(undefined)
  const [showSelectOutlet, setShowSelectOutlet] = useState(false)
  // const [selectedOutlet, setSelectedOutlet] = useState<OutletWithStatus | undefined>({
  //   outlet_guid: '35ca55ad-fb5c-4557-b31b-24fe78a38e18',
  //   outlet_name: 'Ra Premiere Simatupang',
  // })
  const [request, setRequest] = useState(initialFilter)
  const [therapist, setTherapist] = useState<Array<Employee>>([])
  const {updateOutlet, setDate, outlet} = useBookOrder()

  // console.log({events})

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

  useEffect(() => {
    if (currentDate) {
      setDate(currentDate.format('yyyy-MM-DD'))
    }
  }, [currentDate])

  // useEffect(() => {
  //   if (selectedOutlet) {
  //     refetch()
  //   }
  // }, [selectedOutlet])

  const {data, refetch} = useUnassignedOrder()
  const {data: assignedOrders, refetch: refetchAssigned} = useAssignedOrder()

  const assignedOrderData = useMemo(() => assignedOrders, [assignedOrders])

  useEffect(() => {
    if (data) {
      // check count
      if ((data?.response?.data?.length || 0) < (data?.response?.total_data || 0)) {
        setRequest({...request, limit: data?.response?.total_data})
      }
    }
  }, [data])

  useEffect(() => {
    if (assignedOrderData?.response?.data?.length) {
      const orders = assignedOrderData?.response?.data?.map((order: any) => {
        console.log({order})
        const startTime = moment(order.booking_date, 'yyyy-MM-DD HH:mm:ss')
        // const totalDuration = order.treatment.reduce(
        //   (partialSum, a) => partialSum + (a.duration || 0),
        //   0
        // )
        const endTime = moment(order.booking_date, 'yyyy-MM-DD HH:mm:ss')
        endTime.add(60, 'minutes')
        return {
          start: startTime.toDate(),
          end: endTime.toDate(),
          isDraggable: false,
          isResizable: false,
          // resourceId: order.guid,
          resourceId: order?.teraphist?.guid,
          orderId: order?.guid,
          color: order.color,
          data: {
            appoinment: {
              // treatments: order.treatment?.map((x) => x.name),
              treatments: ['check'] as Array<string>,
              room: order.type_facility?.toLowerCase() === 'cabin' ? 'Cabin' : 'In Room',
              status: capitalizeEachWord(order.status_booking),
            },
          },
        } as EventItem
      })
      setEvents(orders)
    }
  }, [assignedOrderData])

  const fetchEmployees = async (limit = 10) => {
    try {
      const res = await getEmployees({
        ...initialFilterEmployee,
        filter: {
          ...initialFilterEmployee.filter,
          outlet_id: outlet?.outlet_guid,
          set_outlet_id: Boolean(outlet?.outlet_guid),
          set_job_id: true,
          job_id: '499db2c1-bca9-46a1-b921-34a036bc0fe6',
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
    if (outlet) {
      // updateOutlet(selectedOutlet)
      fetchEmployees()
    }
  }, [outlet])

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
          <div className='col-9'>&nbsp;</div>
          <div className='col-3'>
            {outlet && (
              <UnAssignedOrder
                onSelectOrder={(order) => setSelectedOrder(order)}
                outlet={outlet!}
              />
            )}
          </div>
          <div className='col-9'>
            <div className='w-100 card shadow-wit-2 p-6'>
              <div style={{position: 'relative', height: '600px', overflow: 'auto'}}>
                {!outlet && (
                  <div className='d-flex flex-row justify-content-center'>
                    <Spinner animation='border' />
                  </div>
                )}
                {outlet && (
                  <>
                    <div className='mb-3'>
                      <div className='w-100'>
                        <div className='d-flex flex-row align-items-center'>
                          <div className='col-6'>
                            <h3>Jadwal Terapis</h3>
                          </div>
                          <div className='col-6 d-flex justify-content-end'>
                            <div
                              className='btn btn-light-primary d-flex flex-row justify-content-end align-items-center gap-2 cursor-pointer'
                              style={{width: 'max-content', paddingRight: 12}}
                              onClick={() => {
                                // const outlet = currentUser?.detail_data?.outlet
                                // if (outlet?.outlet_id && outlet?.outlet_name) {
                                //   return
                                // }

                                setShowSelectOutlet(true)
                              }}
                            >
                              <span>{outlet?.outlet_name}</span>
                              <i className='fa fa-location-dot fs-3 mb-1'></i>
                            </div>
                          </div>
                        </div>
                        <div className='col-12 mt-3'>
                          <div className='d-flex flex-row justify-content-between'>
                            <select
                              className='form-select form-select-sm form-select-solid w-200px'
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
                                  // onClick={() => props.onNavigate('TODAY')}
                                >
                                  {moment(currentDate).format('DD MMMM yyyy')}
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
                                  // onClick={() => props.onNavigate('NEXT')}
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
                        <div className='col-12 mt-3'>
                          <div className='d-flex flex-row justify-content-between align-items-center'>
                            <div className='d-flex flex-row gap-3'>
                              <span className='badge badge-danger'>
                                <b className='me-3'>{outlet?.order_expired || 0}</b> Order Expired
                              </span>
                              <span className='badge badge-warning'>
                                <b className='me-3'>{outlet?.need_confirm || 0}</b> Order Perlu
                                Konfirmasi
                              </span>
                              <span className='badge badge-light-success'>
                                <b className='me-3'>{outlet?.in_treatment || 0}</b> In Treatment
                              </span>
                              <span className='badge badge-success'>
                                <b className='me-3'>{outlet?.complete || 0}</b> Complete
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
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
                        const order = assignedOrderData?.response?.data.find(
                          (x) => x.guid === item.orderId
                        )
                        setSelectedOrder(order)
                        // setTimeout(() => {
                        //   setShowAssignTherapist(true)
                        // }, 200)
                      }}
                      eventPropGetter={(event) => {
                        let bgColor = '#3174ad',
                          color = 'white'
                        if (event?.data?.appoinment?.status?.toLowerCase() === 'in treatment') {
                          color = '#50cd89'
                          bgColor = '#50cd89'
                        }
                        if (event?.data?.appoinment?.status?.toLowerCase() === 'awaiting payment') {
                          bgColor = '#ffc700'
                        }
                        return {
                          style: {
                            color,
                            backgroundColor: bgColor,
                            borderColor: 'white',
                          },
                        }
                      }}
                      components={{
                        toolbar: () => {
                          return null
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
                            return (
                              <div>
                                <p>
                                  {/* <b>{props.event?.data?.appoinment?.status}</b> */}
                                  <span className='mt-3 text-white'>
                                    <span style={{fontSize: 12}}>
                                      {props.event?.data?.appoinment?.room}
                                    </span>
                                    <br />
                                    <br />
                                    <span className='mt-3' style={{fontSize: 13, fontWeight: 600}}>
                                      {props.event?.data?.appoinment?.status}
                                    </span>
                                  </span>
                                </p>
                                {/* <ul>
                              {props.event?.data?.appoinment?.treatments?.map((tr) => (
                                <li key={tr}>{tr}</li>
                              ))}
                            </ul> */}
                              </div>
                            )
                          },
                        },
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <AssignTherapistModal
          show={showAssignTherapist}
          closeModal={() => setShowAssignTherapist(false)}
          order={selectedOrder || undefined}
          therapist={therapist}
          onSuccessAssign={() => {
            setShowAssignTherapist(false)
            refetch()
            refetchAssigned()
          }}
          isUpdate={selectedOrder?.status_booking === 'assigned'}
        />
        <BookingFormModal
          show={showNewReservation}
          closeModal={() => setShowNewReservation(false)}
          outlet_id={outlet?.outlet_guid || ''}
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
            updateOutlet(data)
            setRequest({
              ...request,
              filter: {
                ...request.filter,
                set_outlet_guid: Boolean(data),
                outlet_guid: data?.outlet_guid,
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
      <BookOrderProvider>
        <UnAssignedOrderProvider>
          <AssignedOrderProvider>
            <FormStateProvider>
              <BookOrderPage />
            </FormStateProvider>
          </AssignedOrderProvider>
        </UnAssignedOrderProvider>
      </BookOrderProvider>
    </>
  )
}

export default BookOrderWrapper
