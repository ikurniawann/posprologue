import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { useAuth } from '@/app/modules/auth'
import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useMemo, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { initialFilter } from '../../../core/_models'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { FilterDropdownStatus } from './FilterDropdownStatus'

const StoreRequestTransferListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [outlet, setOutlet] = useState<any>(undefined)
  const [supplier, setSupplier] = useState<any>(undefined)
  const [pic, setPic] = useState<any>(undefined)
  const [startDateRequest, setStartDateRequest] = useState<moment.Moment>(moment())
  const [startDateTransfer, setStartDateTransfer] = useState<moment.Moment>(moment())
  const [startDateReceive, setStartDateReceive] = useState<moment.Moment>(moment())
  const [endDateRequest, setEndDateRequest] = useState<moment.Moment>(moment())
  const [endDateTransfer, setEndDateTransfer] = useState<moment.Moment>(moment())
  const [endDateReceive, setEndDateReceive] = useState<moment.Moment>(moment())
  const [status, setStatus] = useState<any>(null)
  const {isLoading} = useQueryResponse()

  const {currentUser} = useAuth()
  const userOutlet = currentUser?.detail_data?.outlet
  const hasOutlet = useMemo(() => {
    return Boolean(userOutlet?.outlet_id && userOutlet?.outlet_name)
  }, [currentUser, userOutlet])

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  useEffect(() => {
    if (hasOutlet) {
      setOutlet({label: userOutlet?.outlet_name, value: userOutlet?.outlet_id})
      updateState({
        filter: {
          ...filterValue,
          outlet_id_value: userOutlet?.outlet_id,
          set_outlet_id: true,
        },
        ...updateState,
      })
    }
  }, [hasOutlet])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    setSupplier(null)
    setPic(null)
    setStartDateRequest(moment())
    setEndDateRequest(moment())
    setStartDateTransfer(moment())
    setEndDateTransfer(moment())
    setStartDateReceive(moment())
    setEndDateReceive(moment())
    setStatus(null)
    if (!hasOutlet) {
      setOutlet(null)
      updateState({
        filter: filterValue,
        page: 1,
        ...updateState,
      })
    } else {
      updateState({
        filter: {
          ...filterValue,
          outlet_id_value: userOutlet?.outlet_id,
          set_outlet_id: true,
        },
        page: 1,
        ...updateState,
      })
    }
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  const handleCallbackRequest = (start: moment.Moment, end: moment.Moment) => {
    setStartDateRequest(start)
    setEndDateRequest(end)
    setFilterValue({
      ...filterValue,
      set_request_start_date: Boolean(start),
      set_request_end_date: Boolean(end),
      request_start_date: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      request_end_date: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    })
  }

  const handleCallbackTransfer = (start: moment.Moment, end: moment.Moment) => {
    setStartDateTransfer(start)
    setEndDateTransfer(end)
    setFilterValue({
      ...filterValue,
      set_transfer_start_date: Boolean(start),
      set_transfer_end_date: Boolean(end),
      transfer_start_date: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      transfer_end_date: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    })
  }

  const handleCallbackReceive = (start: moment.Moment, end: moment.Moment) => {
    setStartDateReceive(start)
    setEndDateReceive(end)
    setFilterValue({
      ...filterValue,
      set_receive_start_date: Boolean(start),
      set_receive_end_date: Boolean(end),
      receive_start_date: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      receive_end_date: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    })
  }

  return (
    <>
      <button
        disabled={isLoading}
        type='button'
        className='btn btn-light-primary me-3'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
        data-kt-menu-static='true'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-600px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Store Request Number:</label>
                  <input
                    type='text'
                    id='po_number'
                    className='form-control form-control-solid'
                    placeholder='Store Request Number'
                    value={filterValue?.transfer_number}
                    onChange={(e) =>
                      setFilterValue({
                        ...filterValue,
                        transfer_number: e.target.value,
                        set_transfer_number: Boolean(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  <FilterDropdownOutlet
                    onValueChange={(newValue) => {
                      setOutlet(newValue)
                      setFilterValue({
                        ...filterValue,
                        outlet_id_value: newValue?.value,
                        set_outlet_id: Boolean(newValue?.value),
                      })
                    }}
                    currentValue={outlet}
                    isDisabled={hasOutlet}
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Request Date:</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <DateRangePicker
                      initialSettings={{
                        startDate: startDateRequest
                          ? startDateRequest.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        endDate: endDateRequest
                          ? endDateRequest.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        ranges: {
                          Today: [moment().toDate(), moment().toDate()],
                          Yesterday: [
                            moment().subtract(1, 'days').toDate(),
                            moment().subtract(1, 'days').toDate(),
                          ],
                          'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                          'Last 30 Days': [
                            moment().subtract(29, 'days').toDate(),
                            moment().toDate(),
                          ],
                          'This Month': [
                            moment().startOf('month').toDate(),
                            moment().endOf('month').toDate(),
                          ],
                          'Last Month': [
                            moment().subtract(1, 'month').startOf('month').toDate(),
                            moment().subtract(1, 'month').endOf('month').toDate(),
                          ],
                        },
                      }}
                      onCallback={handleCallbackRequest}
                    >
                      <div className={clsx('position-relative w-100')}>
                        <span className='form-control form-control-solid w-100'>{`${startDateRequest.format(
                          'DD/MM/yyyy'
                        )} - ${endDateRequest.format('DD/MM/yyyy')}`}</span>
                        <input
                          type='text'
                          className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={true}
                        />
                        <i
                          className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                          style={{top: 12}}
                        ></i>
                      </div>
                    </DateRangePicker>
                  </div>
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Transfer Date:</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <DateRangePicker
                      initialSettings={{
                        startDate: startDateTransfer
                          ? startDateTransfer.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        endDate: endDateTransfer
                          ? endDateTransfer.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        ranges: {
                          Today: [moment().toDate(), moment().toDate()],
                          Yesterday: [
                            moment().subtract(1, 'days').toDate(),
                            moment().subtract(1, 'days').toDate(),
                          ],
                          'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                          'Last 30 Days': [
                            moment().subtract(29, 'days').toDate(),
                            moment().toDate(),
                          ],
                          'This Month': [
                            moment().startOf('month').toDate(),
                            moment().endOf('month').toDate(),
                          ],
                          'Last Month': [
                            moment().subtract(1, 'month').startOf('month').toDate(),
                            moment().subtract(1, 'month').endOf('month').toDate(),
                          ],
                        },
                      }}
                      onCallback={handleCallbackTransfer}
                    >
                      <div className={clsx('position-relative w-100')}>
                        <span className='form-control form-control-solid w-100'>{`${startDateTransfer.format(
                          'DD/MM/yyyy'
                        )} - ${endDateTransfer.format('DD/MM/yyyy')}`}</span>
                        <input
                          type='text'
                          className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={true}
                        />
                        <i
                          className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                          style={{top: 12}}
                        ></i>
                      </div>
                    </DateRangePicker>
                  </div>
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Receive Date:</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <DateRangePicker
                      initialSettings={{
                        startDate: startDateReceive
                          ? startDateReceive.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        endDate: endDateReceive
                          ? endDateReceive.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        ranges: {
                          Today: [moment().toDate(), moment().toDate()],
                          Yesterday: [
                            moment().subtract(1, 'days').toDate(),
                            moment().subtract(1, 'days').toDate(),
                          ],
                          'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                          'Last 30 Days': [
                            moment().subtract(29, 'days').toDate(),
                            moment().toDate(),
                          ],
                          'This Month': [
                            moment().startOf('month').toDate(),
                            moment().endOf('month').toDate(),
                          ],
                          'Last Month': [
                            moment().subtract(1, 'month').startOf('month').toDate(),
                            moment().subtract(1, 'month').endOf('month').toDate(),
                          ],
                        },
                      }}
                      onCallback={handleCallbackReceive}
                    >
                      <div className={clsx('position-relative w-100')}>
                        <span className='form-control form-control-solid w-100'>{`${startDateReceive.format(
                          'DD/MM/yyyy'
                        )} - ${endDateReceive.format('DD/MM/yyyy')}`}</span>
                        <input
                          type='text'
                          className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={true}
                        />
                        <i
                          className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                          style={{top: 12}}
                        ></i>
                      </div>
                    </DateRangePicker>
                  </div>
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Status:</label>
                  <FilterDropdownStatus
                    currentValue={status}
                    onChange={(newValue) => {
                      setStatus(newValue)
                      setFilterValue({
                        ...filterValue,
                        status_store_request_value: newValue?.map((x) => x.value),
                        set_status_store_request: Boolean(newValue?.value),
                      })
                    }}
                  />
                </div>
              </div>
            </div>
          </PropagateWrapper>

          <div className='d-flex justify-content-end'>
            <button
              type='button'
              disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              disabled={isLoading}
              type='button'
              onClick={filterData}
              className='btn btn-primary fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export { StoreRequestTransferListFilter }

