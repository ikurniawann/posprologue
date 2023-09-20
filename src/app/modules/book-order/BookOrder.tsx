'use client'

import {FC, useLayoutEffect, useState} from 'react'
import {Calendar as BigCalendar, Views, momentLocalizer, stringOrDate} from 'react-big-calendar'
import {useIntl} from 'react-intl'
import withDragDrop from 'react-big-calendar/lib/addons/dragAndDrop'
import {EventItem} from './core/_models'
import moment from 'moment'
import {PageTitle, useLayout} from '../../../_metronic/layout/core'
import {KTIcon} from '../../../_metronic/helpers'
import DateRangePicker from 'react-bootstrap-daterangepicker'

const DnDCalendar = withDragDrop<EventItem>(BigCalendar)

export const EVENTS: EventItem[] = [
  {
    start: moment('2023-09-21T09:00:00').toDate(),
    end: moment('2023-09-21T10:00:00').toDate(),
    data: {
      appoinment: {
        id: 1,
        status: 'In Room',
        treatments: ['Foot Scrub - Masker', 'Body Massage'],
        room: '702',
      },
    },
    isDraggable: true,
    resourceId: 1,
  },
  {
    start: moment('2023-09-21T10:30:00').toDate(),
    end: moment('2023-09-21T11:00:00').toDate(),
    data: {
      appoinment: {
        id: 2,
        status: 'CI',
        treatments: ['Body Massage'],
        room: '703',
      },
    },
    isDraggable: true,
    isResizable: true,
    resourceId: 2,
  },
]

const BookOrderPage: FC = () => {
  const [events, setEvents] = useState(EVENTS)
  const {config, updateConfig} = useLayout()
  const [currentDate, setCurrentDate] = useState(moment())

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

  const resources = [
    {id: 1, title: 'Dr Graff', image: '/media/avatars/300-14.jpg'},
    {id: 2, title: 'Dr Alex', image: '/media/avatars/300-14.jpg'},
    {id: 3, title: 'Dr Michelle', image: '/media/avatars/300-14.jpg'},
  ]

  return (
    <>
      <div className='row pb-5'>
        <div className='col-3'>
          <div className='card h-100 p-4'>
            <button className='btn btn-primary btn-sm mb-5'>Tambah Reservasi</button>
            <div className='d-flex flex-row gap-3'>
              <h4>Unassigned Order</h4>
              <span className='badge badge-circle badge-danger'>5</span>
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
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 11, 12, 13, 14, 15].map((x) => (
                  <div
                    key={x}
                    className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3'
                  >
                    <div className='d-flex flex-column'>
                      <span className='text-gray-400 fw-semibold mb-1'>19 September 2023</span>
                      <h4 className='text-gray-800 fw-bold text-hover-primary mb-1'>
                        09:00 - 11:00
                      </h4>
                      <span>In Room</span>
                    </div>
                    <button className='btn btn-secondary btn-sm' style={{height: 'max-content'}}>
                      Assign
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className='col-9'>
          <div className='w-100 card p-6'>
            <div style={{position: 'relative', height: '600px', overflow: 'auto'}}>
              <DnDCalendar
                events={events}
                resources={resources}
                draggableAccessor={(event) => !!event.isDraggable}
                resizableAccessor={'isResizable'}
                localizer={momentLocalizer(moment)}
                defaultView={Views.DAY}
                date={currentDate?.toDate()}
                showAllEvents
                views={[Views.DAY]}
                components={{
                  toolbar: (props: any) => {
                    console.log(props)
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
                            <span className='ms-3'>Room {props.event?.data?.appoinment?.room}</span>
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
    </>
  )
}

const BookOrderWrapper = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Book Order</PageTitle>
      <BookOrderPage />
    </>
  )
}

export default BookOrderWrapper
