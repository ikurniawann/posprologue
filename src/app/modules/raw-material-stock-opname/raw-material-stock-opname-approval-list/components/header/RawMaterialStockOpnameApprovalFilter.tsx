import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { initialFilterEmployee } from '@/app/core/employee/_model'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import moment from 'moment'
import { useEffect, useState } from 'react'
import { initialFilter } from '../../../core/_models'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterEmployee } from '@/app/modules/human-resources/employee/core/_models'
import { initialFilterApprovalLogUser } from '@/app/modules/approval-user/core/_models'
import { useQueryRequest } from '@/app/modules/approval-user/core/QueryRequestProvider'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsStockStatus = [
  { value: '1', label: 'Below Minimum' },
  { value: '2', label: 'Normal' },
]

const RawMaterialStockOpnameApprovalFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterApprovalLogUser.filter)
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
    setFilterValue(initialFilterApprovalLogUser.filter)
    updateState({ filter: initialFilterApprovalLogUser.filter , 
      page: 1,})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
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
        hasMore: false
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
              <label className='form-label fs-6 fw-bold'>Employee:</label>
              <DropdownSelectAsyncPaginate
                key={'employees'}
                loadOptions={loadOptions}
                value={filterValue?.requester_name ? { label: filterValue?.requester_name, value: filterValue?.requester_id } : null}
                onChange={(e: any) => setFilterValue({
                  ...filterValue,
                  requester_id: e.value,
                  requester_name: e.label,
                  set_user_requester_name: true,
                  set_activity_type: true,
                  activity_type: "Raw Material - Stock Opname"
                })}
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

export { RawMaterialStockOpnameApprovalFilter }
