import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilter as initialFilterEmployee } from '@/app/modules/human-resources/employee/core/_models'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { FilterDropdownCoa } from './FilterDropdownCoa'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { useAuth } from '@/app/modules/auth'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const JournalHistoryListFilter = () => {
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(5, 'days'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const [selectedCoa, setSelectedCoa] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()

    if(currentUser?.detail_data?.outlet){
      setSelectedOutlet({value: currentUser?.detail_data?.outlet.outlet_id, label: currentUser?.detail_data?.outlet.outlet_name})
    }

  }, [])

  const resetData = () => {
    setSelectedOutlet(null)
    setSelectedCoa(null)
    setFilterValue(initialFilter.filter)
    updateState({filter: initialFilter.filter, page: 1})
  }

  const filterData = () => {
    const formattedFromDateTime = moment(state.start).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDateTime = moment(state.end).format('YYYY-MM-DD') + 'T23:59:59.999999999Z'
    filterValue!.journal_date_from = formattedFromDateTime
    filterValue!.journal_date_to = formattedEndDateTime
    filterValue!.set_journal_date_range = true
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10000
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadEmployee = async (inputValue: any) => {
    try {
      const requestBody = initialFilterEmployee
      requestBody!.filter!.set_fullname = inputValue !== ''
      requestBody!.filter!.fullname = inputValue
      requestBody!.limit = 10000
      const data = await getEmployeeDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.fullname,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadCoa = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCOA
      requestBody!.filter!.set_account_name = inputValue !== ''
      requestBody!.filter!.account_name = inputValue
      requestBody!.limit = 10000
      const data = await getCoaDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.id,
        label: item?.account_name?.en,
        // label: item.account_name?.en,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              {/* <DropdownAsyncSelect
                loadOptions={loadOutlet}
                value={
                  filterValue?.outlet_id
                    ? {label: filterValue?.outlet_name, value: filterValue?.outlet_id}
                    : null
                }
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    outlet_id: e.value,
                    outlet_name: e.label,
                    set_outlet_id: true,
                  })
                }
                placeholder='Select Outlet'
              /> */}
              <FilterDropdownOutlet
                placeholder='Select Outlet'
                currentValue={selectedOutlet}
                onValueChange={(newValue) => {
                  setSelectedOutlet(newValue)
                  console.log(newValue)
                  setFilterValue({
                    ...filterValue,
                    outlet_id: newValue.value,
                    outlet_name: newValue.label,
                    set_outlet_id: true,
                  })
                }}
                isDisabled={false}
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Accounts:</label>
              {/* <DropdownAsyncSelect
                loadOptions={loadCoa}
                value={
                  filterValue?.actor_outlet_id
                    ? {label: filterValue?.actor_outlet_name, value: filterValue?.actor_outlet_id}
                    : null
                }
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    actor_outlet_id: e?.value,
                    actor_outlet_name: e?.label,
                  })
                }
                placeholder='Select Accounts'
              /> */}
              <FilterDropdownCoa
                placeholder='Select Account'
                currentValue={selectedCoa}
                onValueChange={(newValue) => {
                  setSelectedCoa(newValue)
                  setFilterValue({
                    ...filterValue,
                    actor_outlet_id: newValue.value,
                    actor_outlet_name: newValue.label,
                  })
                }}
                isDisabled={false}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Date Period:</label>
              <DateRangePicker
                initialSettings={{
                  startDate: new Date(),
                  endDate: new Date(),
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
                onCallback={handleCallback}
              >
                <div
                  data-kt-daterangepicker='true'
                  data-kt-daterangepicker-opens='left'
                  className={clsx(
                    'btn btn-sm fw-bold  d-flex align-items-center px-4',
                    daterangepickerButtonClass
                  )}
                >
                  <div className='text-gray-600 fw-bold'>{label}</div>
                  <KTIcon iconName='calendar-8' className='fs-1 ms-2 me-0' />
                </div>
              </DateRangePicker>
            </div>
            {/* <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Created By:</label>
              <DropdownAsyncSelect
                loadOptions={loadEmployee}
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Created By'
              />
            </div> */}
          </PropagateWrapper>
          {/* begin::Actions */}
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
          {/* end::Actions */}
        </div>
        {/* end::Content */}
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export { JournalHistoryListFilter }

