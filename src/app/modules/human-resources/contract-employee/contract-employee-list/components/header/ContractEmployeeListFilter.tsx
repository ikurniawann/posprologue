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
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsContractType = [
  { value: 'pkwt', label: 'PKWTT' },
  { value: 'pkwtt', label: 'PKWT' },
  { value: 'daily_worker', label: 'Daily Worker' },
  { value: 'outsourcing', label: 'Outsourcing' },
  { value: 'consultant', label: 'Consultant' },
]

const ContractEmployeeListFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({ filter: initialFilter.filter })
  }

  const filterData = () => {

    if (filterValue?.brand_data) {
      filterValue.brand_guid = filterValue?.brand_data.map((item) => (
        item.value
      ))

      filterValue.set_brand_guid = filterValue.brand_guid.length > 0;
    }

    if (filterValue?.outlet_data) {
      filterValue.outlet_guid = filterValue?.outlet_data.map((item) => (
        item.value
      ))

      filterValue.set_outlet_guid = filterValue.outlet_guid.length > 0;
    }

    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet;
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50;
      const data = await getOutletDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData;
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Brand'
      const data = await getMasterDataDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadSubBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData;
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Sub Brand'
      const data = await getMasterDataDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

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
          {/* begin::Input group */}
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Name:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Name'
                value={filterValue?.employee_name}
                onChange={(e: any) => setFilterValue({ ...filterValue, employee_name: e.target.value, set_employee_name: e.target.value !== null })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              <DropdownAsyncSelect
                loadOptions={loadOutlet}
                isMulti
                placeholder='Select Outlet'
                value={filterValue?.outlet_data}
                onChange={(newValue: any) => setFilterValue({ ...filterValue, 'outlet_data': newValue, set_outlet_guid: true })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Brand:</label>
              <DropdownAsyncSelect
                loadOptions={loadBrand}
                isMulti
                placeholder='Select Brand'
                value={filterValue?.brand_data}
                onChange={(newValue: any) => setFilterValue({ ...filterValue, 'brand_data': newValue, set_brand_guid: true })}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            {/* <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Sub Brand:</label>
              <DropdownAsyncSelect
                loadOptions={loadSubBrand}
                // value={filterValue?.group_id ? { label: filterValue?.outlet_guid, value: filterValue?.outlet_guid } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, outlet_guid: e.value, outlet_guid: e.label, set_job_id: true })}
                placeholder='Select Sub Brand'
              />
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

export { ContractEmployeeListFilter }
