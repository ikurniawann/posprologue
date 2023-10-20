import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { MenuComponent } from '../../../../../../../_metronic/assets/ts/components'
import { KTIcon } from '../../../../../../../_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { getJobDropdown } from '@/app/core/master-data/job/_requests'
import { initialFilterJob } from '@/app/core/master-data/job/_models'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const EmployeeListFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({ start, end })
  }

  const { start, end } = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({ filter: initialFilter.filter })
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  const loadJobTitle = async (inputValue: any) => {
    try {
      const requestBody = initialFilterJob
      requestBody!.filter!.set_job_title = inputValue !== ''
      requestBody!.filter!.job_title = inputValue
      const data = await getJobDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.job_title,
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
              <label className='form-label fs-6 fw-bold'>Fullname:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Fullname'
                value={filterValue?.fullname}
                onChange={(e: any) => setFilterValue({ ...filterValue, fullname: e.target.value, set_fullname: e.target.value !== null })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Nickname:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Nickname'
                value={filterValue?.nickname}
                onChange={(e: any) => setFilterValue({ ...filterValue, nickname: e.target.value, set_nickname: e.target.value !== null })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Job Title:</label>
              <DropdownAsyncSelect
                loadOptions={loadJobTitle}
                value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Job Title'
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Phone Number:</label>
              <input
                type='number'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Phone Number'
                value={filterValue?.phone_number}
                onChange={(e: any) => setFilterValue({ ...filterValue, phone_number: e.target.value, set_phone_number: e.target.value !== null })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Email:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Email'
                value={filterValue?.email}
                onChange={(e: any) => setFilterValue({ ...filterValue, email: e.target.value, set_email: e.target.value !== null })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            {/* <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Join Date:</label>
            <DateRangePicker
              initialSettings={{
                startDate: state.start.toDate(),
                endDate: state.end.toDate(),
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
          </div> */}
            {/* end::Input group */}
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

export { EmployeeListFilter }
