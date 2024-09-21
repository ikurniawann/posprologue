import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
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
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import {initialFilterClosed} from '@/app/modules/report-transaction/core/_models'
import {useQueryClient} from 'react-query'
import {initialFilterShiftTransaction} from '../../core/_models'

const optionsClosedShift = [
  {value: true, label: 'Yes'},
  {value: false, label: 'No'},
]

const ClosingShiftHistoryListFilter = () => {
  const {updateState, state} = useQueryRequest()
  const {currentUser} = useAuth()
  const [filterValue, setFilterValue] = useState(initialFilterShiftTransaction.filter)
  const {isLoading} = useQueryResponse()
  const [selectedClosedShift, setSelectedClosedShift] = useState<any>(null)
  const [selectedOutletRequest, setSelectedOutletRequest] = useState<any>(null)
  const [startDateRequest, setStartDateRequest] = useState<moment.Moment>(moment().startOf('month'))
  const [endDateRequest, setEndDateRequest] = useState<moment.Moment>(moment().endOf('month'))
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()

    if (
      currentUser?.detail_data?.outlet?.outlet_id &&
      currentUser?.detail_data?.outlet?.outlet_name
    ) {
      setFilterValue({
        ...initialFilterClosed,
        outlet_id: currentUser?.detail_data?.outlet?.outlet_id
          ? currentUser?.detail_data?.outlet?.outlet_id
          : '',
        set_outlet_id: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
      })
      updateState({
        ...state,
        filter: {
          ...initialFilterClosed,
          outlet_id: currentUser?.detail_data?.outlet?.outlet_id
            ? currentUser?.detail_data?.outlet?.outlet_id
            : '',
          set_outlet_id: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
        },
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
    setSelectedClosedShift(null)
    setStartDateRequest(moment().startOf('month'))
    setEndDateRequest(moment().endOf('month'))

    updateState(initialFilterShiftTransaction)
  }

  const filterData = () => {
    queryClient.invalidateQueries()
    updateState({
      ...state,
      filter: filterValue,
      page: 1,
    })
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'isInvoiced') {
      setSelectedClosedShift(value)
      setFilterValue({
        ...filterValue,
        // is_invoiced: value?.value ?? false,
      })
    }
  }

  const handleCallbackTransaction = (start: moment.Moment, end: moment.Moment) => {
    setStartDateRequest(start)
    setEndDateRequest(end)
    setFilterValue({
      ...filterValue,
      start_date_transaction: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      end_date_transaction: end.local().format('yyyy-MM-DD[T]23:59:59[Z]'),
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
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  <FilterDropdownOutlet
                    currentUser={currentUser!}
                    placeholder='Select Outlet'
                    currentValue={selectedOutletRequest || null}
                    onValueChange={(newValue) => {
                      setSelectedOutletRequest(newValue)
                      setFilterValue({
                        ...filterValue,
                        outlet_id: newValue ? newValue.value : '',
                        set_outlet_id: Boolean(newValue),
                      })
                    }}
                    isDisabled={false}
                  />
                </div>
              </div>
              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Is Invoiced:</label>
                  <DropdownSelect
                    options={optionsClosedShift}
                    value={selectedClosedShift}
                    onChange={onChangeSelected('isInvoiced')}
                    placeholder='Select Is Invoiced'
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

export {ClosingShiftHistoryListFilter}
