import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {initialFilterEmployee} from '@/app/core/employee/_model'
import {getEmployeeDropdown} from '@/app/core/employee/_requests'
import {FilterEmployee} from '@/app/modules/human-resources/employee/core/_models'
import moment from 'moment'
import {useEffect, useState} from 'react'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter} from '../../../core/_models'
import Select, {components} from 'react-select'
import clsx from 'clsx'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useAuth} from '@/app/modules/auth'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsStockStatus = [
  {value: '1', label: 'Below Minimum'},
  {value: '2', label: 'Normal'},
]

const enumStatusOptions = [
  {
    label: 'Draft',
    value: 'Draft',
  },
  {
    label: 'Waiting For Approval',
    value: 'Waiting For Approval',
  },
  {
    label: 'Rejected',
    value: 'Rejected',
  },
  {
    label: 'Finished',
    value: 'Finished',
  },
]

const RawMaterialStockOpnameFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [state, setState] = useState<DatePickerProps>({
    start: moment().startOf('month'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'
  const {currentUser} = useAuth()

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
    setFilterValue({
      ...filterValue,
      created_at_from: start?.format(moment.HTML5_FMT.DATE),
      created_at_to: end?.format(moment.HTML5_FMT.DATE),
    })
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({filter: initialFilter.filter, page: 1})
  }

  const filterData = () => {
    updateState({
      ...state,
      filter: filterValue,
      page: 1,
    })
  }

  const loadEmployee = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterEmployee.filter,
          fullname: search,
          set_fullname: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterEmployee>

      const res = await getEmployeeDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.fullname,
      }))

      return {
        options: options ? options : [],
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
    const {options: responseOptions, hasMore} = await loadEmployee(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    if (currentUser) {
      const outlet = currentUser?.detail_data?.outlet
      if (outlet) {
        setFilterValue({
          ...filterValue,
          outlet_id: outlet?.guid,
          set_outlet_id: true,
        })
      }
    }
  }, [currentUser])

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
        className='menu menu-sub menu-sub-dropdown w-300px w-md-375px scroll h-500px'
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
            {/* <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>SKU/Barcode:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='SKU/Barcode'
                // value={filterValue?.fullname}
                // onChange={(e: any) => setFilterValue({ ...filterValue, fullname: e.target.value, set_fullname: e.target.value !== null })}
              />
            </div> */}
            {/* end::Input group */}
            {/* begin::Input group */}
            {/* <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Raw Material Name:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Raw Material Name'
                // value={filterValue?.nickname}
                // onChange={(e: any) => setFilterValue({ ...filterValue, nickname: e.target.value, set_nickname: e.target.value !== null })}
              />
            </div> */}
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Status:</label>
              <Select
                styles={{
                  control: (provided) => ({
                    ...provided,
                    border: 'none',
                  }),
                }}
                components={{
                  IndicatorSeparator: null,
                  DropdownIndicator: null,
                  Control: (props) => (
                    <components.Control
                      {...props}
                      className={clsx(
                        props.className,
                        'form-select form-select-solid py-1 px-1 border-0'
                      )}
                    />
                  ),
                  Placeholder: (props) => (
                    <components.Placeholder {...props} className={clsx(props.className)} />
                  ),
                  SelectContainer: (props) => (
                    <components.SelectContainer
                      {...props}
                      className={clsx(props.className, 'border-0')}
                    />
                  ),
                  Input: (props) => <components.Input {...props} />,
                }}
                options={enumStatusOptions}
                className='min-w-100px w-180px me-5'
                placeholder='Select Status'
                isMulti
                value={enumStatusOptions?.filter((x) => {
                  return filterValue?.stock_opname_status?.includes(x.value)
                })}
                onChange={(newValue) => {
                  setFilterValue({
                    ...filterValue,
                    stock_opname_status: newValue.map((x) => x.value),
                  })
                }}
                // isDisabled={isDisabled}
                // placeholder='Tipe fasilitas'
                // options={options}
                // onBlur={onBlur}
              />
            </div>

            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Date:</label>
              <DateRangePicker
                initialSettings={{
                  startDate: filterValue?.created_at_from
                    ? moment(filterValue?.created_at_from).toDate()
                    : new Date(),
                  endDate: filterValue?.created_at_from
                    ? moment(filterValue?.created_at_to).toDate()
                    : new Date(),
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
                  className='p-3 rounded form-control'
                >
                  <div className='text-gray-600 fw-bold'>{label}</div>
                </div>
              </DateRangePicker>
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Employee:</label>
              <DropdownSelectAsyncPaginate
                key={'employees'}
                loadOptions={loadOptions}
                value={
                  filterValue?.created_by_guid
                    ? {label: filterValue?.created_by, value: filterValue?.created_by_guid}
                    : null
                }
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    created_by: e.label,
                    created_by_guid: e.value,
                    set_created_by: true,
                  })
                }
                placeholder='Select Employee'
              />
            </div>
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

export {RawMaterialStockOpnameFilter}
