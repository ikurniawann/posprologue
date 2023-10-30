import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { useQueryRequest } from '@/app/modules/partner-organization/core/QueryRequestProvider'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import { initialFilter } from '@/app/modules/human-resources/employee/core/_models'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { getCity } from '@/app/core/commons/city/_requests'
import { initialFilterCity } from '@/app/core/commons/city/_models'
import { getProvince } from '@/app/core/commons/province/_requests'
import { initialFilterProvince } from '@/app/core/commons/province/_models'
import { initialFilterProductVariant } from '@/app/core/product/product-variant/_models'
import { getProductVariantDropdown } from '@/app/core/product/product-variant/_requests'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsArea = [
  { value: 'WIB', label: 'WIB' },
  { value: 'WITA', label: 'WITA' },
  { value: 'WIT', label: 'WIT' },
]

const SalesByProductListFilter = () => {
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

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50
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
      const requestBody = initialFilter
      requestBody!.filter!.set_fullname = inputValue !== ''
      requestBody!.filter!.fullname = inputValue
      requestBody!.limit = 50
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

  const loadRegion = async (inputValue: any) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50
      const data = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.provinsi_id,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadCity = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCity
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50
      const data = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.city_id,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadProductVariant = async (inputValue: any) => {
    try {
      const requestBody = initialFilterProductVariant
      requestBody!.filter!.set_variant = inputValue !== ''
      requestBody!.filter!.variant = inputValue
      requestBody!.limit = 50
      const data = await getProductVariantDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.sku,
        label: item?.combination?.map((item) => (
          item.type + ':' + item.variant +'\n'
        )),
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
              <DropdownAsyncSelect
                loadOptions={loadOutlet}
                isMulti
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Outlet'
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Date Period:</label>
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
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Area:</label>
              <DropdownSelect
                options={optionsArea}
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Area'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Region:</label>
              <DropdownAsyncSelect
                loadOptions={loadRegion}
                isMulti
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Region'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>City:</label>
              <DropdownAsyncSelect
                loadOptions={loadCity}
                isMulti
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select City'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Product Variant:</label>
              <DropdownAsyncSelect
                loadOptions={loadProductVariant}
                isMulti
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Product Variant'
              />
            </div>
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

export { SalesByProductListFilter }
