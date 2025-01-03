import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {useAuth} from '@/app/modules/auth'
import clsx from 'clsx'
import moment from 'moment'
import {useEffect, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {MenuComponent} from '../../../../../../_metronic/assets/ts/components'
import {KTIcon} from '../../../../../../_metronic/helpers'
import {useQueryRequest} from '../../core/QueryRequestProvider'
import {useQueryResponse} from '../../core/QueryResponseProvider'
import {initialFilter} from '../../core/_models'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import {TransactionHistoryListExport} from './TransactionHistoryListExport'
import {DropdownOutlet} from '@/app/modules/forecast-target-sales/forecast-target-sales-edit/components/DropdownOutlet'

const optionsStatus = [
  {value: 'Awaiting Payment', label: 'Awaiting Payment'},
  {value: 'Completed', label: 'Completed'},
  {value: 'Partialy Paid', label: 'Partialy Paid'},
]

const optionsClosedShift = [
  {value: false, label: 'Open'},
  {value: true, label: 'Closed'},
]

const TransactionHistoryListFilter = () => {
  const {updateState, state} = useQueryRequest()
  const {currentUser} = useAuth()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const {isLoading} = useQueryResponse()
  const [selectedStatus, setSelectedStatus] = useState<any>([])
  const [selectedClosedShift, setSelectedClosedShift] = useState<any>(null)
  const [selectedOutletRequest, setSelectedOutletRequest] = useState<any>(null)
  const [selectedOutletSource, setSelectedOutletSource] = useState<any>(null)
  const [startDateRequest, setStartDateRequest] = useState<moment.Moment>(moment().startOf('month'))
  const [endDateRequest, setEndDateRequest] = useState<moment.Moment>(moment().endOf('month'))
  const [startDateTransfer, setStartDateTransfer] = useState<moment.Moment>(moment())
  const [endDateTransfer, setEndDateTransfer] = useState<moment.Moment>(moment())

  useEffect(() => {
    MenuComponent.reinitialization()

    if (
      currentUser?.detail_data?.outlet?.outlet_id &&
      currentUser?.detail_data?.outlet?.outlet_name
    ) {
      setFilterValue({
        ...initialFilter.filter,
        param_outlet_guid: currentUser?.detail_data?.outlet?.outlet_id
          ? currentUser?.detail_data?.outlet?.outlet_id
          : '',
        set_outlet_guid: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
      })
      updateState({
        filter: {
          ...initialFilter.filter,
          param_outlet_guid: currentUser?.detail_data?.outlet?.outlet_id
            ? currentUser?.detail_data?.outlet?.outlet_id
            : '',
          set_outlet_guid: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
        },
        ...updateState,
      })
      const selected = {
        label: currentUser?.detail_data?.outlet?.outlet_name,
        value: currentUser?.detail_data?.outlet?.outlet_id,
      }
      setSelectedOutletRequest(selected)
    }
  }, [])

  const resetData = () => {
    if (
      !Boolean(
        currentUser?.detail_data?.outlet?.outlet_name && currentUser?.detail_data?.outlet?.outlet_id
      )
    ) {
      setSelectedOutletRequest(null)
    }
    setSelectedOutletSource(null)
    setSelectedStatus([])
    setSelectedClosedShift(null)
    setStartDateRequest(moment().startOf('month'))
    setEndDateRequest(moment().endOf('month'))
    setStartDateTransfer(moment().startOf('month'))
    setEndDateTransfer(moment().endOf('month'))

    setFilterValue({
      ...initialFilter.filter,
      param_outlet_guid: currentUser?.detail_data?.outlet?.outlet_id
        ? currentUser?.detail_data?.outlet?.outlet_id
        : '',
      set_outlet_guid: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
    })

    updateState({
      filter: {
        ...initialFilter.filter,
        param_outlet_guid: currentUser?.detail_data?.outlet?.outlet_id
          ? currentUser?.detail_data?.outlet?.outlet_id
          : '',
        set_outlet_guid: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
      },
      page: 1,
      ...updateState,
    })
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'status') {
      setSelectedStatus(value)

      let statusList: string[] = []
      if (value) {
        value.forEach((element) => {
          statusList.push(element.value)
        })
      }

      setFilterValue({
        ...filterValue,
        set_status: Boolean(statusList.length > 0),
        param_status: statusList,
      })
    } else if (name === 'closedShift') {
      setSelectedClosedShift(value)

      setFilterValue({
        ...filterValue,
        set_is_closed: Boolean(value),
        is_closed: value ? value.value : false,
      })
    }
  }

  const handleCallbackTransaction = (start: moment.Moment, end: moment.Moment) => {
    setStartDateRequest(start)
    setEndDateRequest(end)
    setFilterValue({
      ...filterValue,
      set_start_transaction_date: Boolean(start),
      set_end_transaction_date: Boolean(end),
      param_start_transaction_date: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      param_end_transaction_date: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    })
  }

  const handleCallbackPayment = (start: moment.Moment, end: moment.Moment) => {
    setStartDateTransfer(start)
    setEndDateTransfer(end)
    setFilterValue({
      ...filterValue,
      set_start_payment_date: Boolean(start),
      set_end_payment_date: Boolean(end),
      param_start_payment_date: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      param_end_payment_date: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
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
      {/* Export Button */}
      <TransactionHistoryListExport filter={filterValue!} />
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
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  {/* <FilterDropdownOutlet
                    placeholder='Select Outlet'
                    currentValue={selectedOutletRequest || null}
                    onValueChange={(newValue) => {
                      setSelectedOutletRequest(newValue)
                      setFilterValue({
                        ...filterValue,
                        param_outlet_guid: newValue ? newValue.value : '',
                      })
                    }}
                    isDisabled={false}
                  /> */}
                  <DropdownOutlet
                    label='Outlet'
                    showLabel={false}
                    currentValue={selectedOutletRequest || null}
                    onBlur={() => {}}
                    onValueChange={(newValue) => {
                      setSelectedOutletRequest(newValue)
                      setFilterValue({
                        ...filterValue,
                        param_outlet_guid: newValue ? newValue.value : '',
                        set_outlet_guid: Boolean(newValue),
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Transfer Number:</label>
                  <InputGroup
                    placeholder='ID Transaction'
                    value={filterValue?.param_transaction_number}
                    onChange={(e) =>
                      setFilterValue({
                        ...filterValue,
                        param_transaction_number: e.target.value,
                        set_transaction_number: Boolean(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Status:</label>
                  <DropdownSelect
                    options={optionsStatus}
                    isMulti
                    value={selectedStatus}
                    onChange={onChangeSelected('status')}
                    placeholder='Select Status'
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Closed Shift:</label>
                  <DropdownSelect
                    options={optionsClosedShift}
                    value={selectedClosedShift}
                    onChange={onChangeSelected('closedShift')}
                    placeholder='Select Closed Shift'
                    isClearable
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Transaction Date:</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <DateRangePicker
                      initialSettings={{
                        startDate: startDateRequest
                          ? startDateRequest.format('MM/DD/yyyy')
                          : moment().startOf('month').format('MM/DD/yyyy'),
                        endDate: endDateRequest
                          ? endDateRequest.format('MM/DD/yyyy')
                          : moment().endOf('month').format('MM/DD/yyyy'),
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
                      onCallback={handleCallbackTransaction}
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

              {/* <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet Source:</label>
                  <FilterDropdownOutlet
                    placeholder='Select Outlet Source'
                    currentValue={selectedOutletSource || null}
                    onValueChange={(newValue) => {
                      setSelectedOutletSource(newValue)
                      setFilterValue({
                        ...filterValue,
                        outlet_source_guid: newValue ? newValue.value : '',
                        set_outlet_source_guid: Boolean(newValue),
                      })
                    }}
                    isDisabled={false}
                  />
                </div>
              </div> */}

              {/* <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Payment Date:</label>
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
                        'Last 30 Days': [moment().subtract(29, 'days').toDate(), moment().toDate()],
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
                    onCallback={handleCallbackPayment}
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
              </div> */}
            </div>
          </PropagateWrapper>
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              // disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              // disabled={isLoading}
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

export {TransactionHistoryListFilter}
