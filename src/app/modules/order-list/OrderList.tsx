import {KTCard} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import moment from 'moment'
import {FC, useEffect, useRef, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useAuth} from '../auth'
import {AssignTherapistModal} from '../book-order/components/AssignTherapistModal'
import {BookingFormModal} from '../book-order/components/BookingFormModal'
import {OutletListModal} from '../book-order/components/OutletListModal'
import {BookOrderProvider, useBookOrder} from '../book-order/core/BookOrderProvider'
import {FormStateProvider} from '../order/core/FormStateProvider'
import {ModalProvider} from '../order/core/_ModalProvider'
import {FilterOutlet, initialFilterOutlet} from '../outlet/core/_models'
import {getOutlets} from '../outlet/core/_requests'
import {ListViewProvider} from './core/ListViewProvider'
import {OrderAssignProvider, useOrderAssign} from './core/OrderAssignProvider'
import {QueryRequestProvider, useQueryRequest} from './core/QueryRequestProvider'
import {QueryResponseProvider, useQueryResponse} from './core/QueryResponseProvider'
import {OrderTable} from './table/OrderTable'

const OrderListPage: FC = () => {
  const [selectedDate, setSelectedDate] = useState(moment())
  const [showNewReservation, setShowNewReservation] = useState<boolean>(false)
  const [showSelectOutlet, setShowSelectOutlet] = useState<boolean>(false)
  const [outlets, setOutlets] = useState<Array<any>>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

  const {updateOutlet, outlet} = useBookOrder()
  const {selectedOrder, showAssignTherapist, setShowAssignTherapist} = useOrderAssign()

  const {updateState, state} = useQueryRequest()
  const {refetch} = useQueryResponse()
  const {currentUser} = useAuth()

  const [outletForm, setOutletForm] = useState<any>(outlet)

  const addOrSelect = useRef<string>('')

  // useEffect(() => {
  //   if (selectedDate) {

  //   }
  // }, [])

  const loadOutlets = async () => {
    try {
      const res = await getOutlets(initialFilterOutlet)
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(
          (res?.response?.data || []).map((x) => ({
            label: x.name,
            value: x.guid,
          }))
        )
        // if (!initOutletSelected()) {
        //   updateState({
        //     filter: {
        //       ...state.filter,
        //       outlet_guid: e?.value,
        //       set_outlet_guid: Boolean(e),
        //     },
        //     ...updateState,
        //   })
        // }
      }
    } catch (error) {
      console.error(error)
    }
  }

  const fetchOutlets = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterOutlet.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterOutlet>

      const res = await getOutlets(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await fetchOutlets(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const initOutletSelected = () => {
    const outlet = currentUser?.detail_data?.outlet!
    if (outlet?.outlet_id) {
      // const select = outlets.find((item) => item.value === outlet?.outlet_id)
      setSelectedOutlet({
        label: currentUser?.detail_data?.outlet?.outlet_name,
        value: outlet?.outlet_id,
      })

      updateState({
        filter: {
          ...state.filter,
          outlet_guid: outlet?.outlet_id,
          set_outlet_guid: Boolean(outlet?.outlet_id),
        },
        ...updateState,
      })
    }

    return Boolean(outlet?.outlet_id)
  }

  useEffect(() => {
    loadOutlets()
    initOutletSelected()
  }, [])

  useEffect(() => {
    if (!showSelectOutlet) addOrSelect.current = ''
  }, [showSelectOutlet])

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='d-flex flex-row justify-content-between align-items-end mb-5 px-7'>
            <button
              className='btn btn-primary btn-sm'
              style={{height: 'max-content'}}
              onClick={() => {
                setShowSelectOutlet(true)
                addOrSelect.current = 'add'
              }}
            >
              Tambah Reservasi
            </button>
            <div className='d-flex flex-column gap-2'>
              <h3 className='text-end'>{selectedDate?.format('DD MMMM yyyy')}</h3>
              <div className='d-flex flex-row justify-content-end gap-2'>
                {/* <DropdownSelectAsyncPaginate
                  className='min-w-250px me-5'
                  key={'outlets'}
                  loadOptions={loadOptions}
                  value={selectedOutlet}
                  onChange={(e: any) => {
                    setSelectedOutlet(e)
                    updateState({
                      filter: {
                        ...state.filter,
                        outlet_guid: e?.value,
                        set_outlet_guid: Boolean(e),
                      },
                      ...updateState,
                    })
                  }}
                  placeholder='Select Outlets'
                  isDisabled={Boolean(
                    currentUser?.detail_data?.outlet?.outlet_id &&
                      currentUser?.detail_data?.outlet?.outlet_name
                  )}
                /> */}
                <div className='d-flex justify-content-end'>
                  <div
                    className='btn btn-info d-flex flex-row justify-content-end align-items-center gap-2 cursor-pointer'
                    style={{width: 'max-content', paddingRight: 12}}
                    onClick={() => {
                      // const outlet = currentUser?.detail_data?.outlet
                      // if (outlet?.outlet_id && outlet?.outlet_name) {
                      //   return
                      // }

                      setShowSelectOutlet(true)
                      addOrSelect.current = 'select'
                    }}
                  >
                    <span>{outletForm?.outlet_name || outlet?.outlet_name || ''}</span>
                    <i style={{fontSize: '14px'}} className='fa fa-location-dot mx-1 my-1'></i>
                  </div>
                </div>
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
                    startDate: moment().format('MM/DD/yyyy'),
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
            if (addOrSelect.current === 'select') {
              // updateOutlet(data)
              setOutletForm(data)
              updateState({
                filter: {
                  ...state.filter,
                  outlet_guid: data.outlet_guid,
                  set_outlet_guid: Boolean(data.outlet_guid),
                },
                ...updateState,
              })
              return
            }

            // setOutletForm(data)
            updateOutlet(data)
            setShowNewReservation(true)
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
          onSuccessAssign={() => {
            setShowAssignTherapist(false)
          }}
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
