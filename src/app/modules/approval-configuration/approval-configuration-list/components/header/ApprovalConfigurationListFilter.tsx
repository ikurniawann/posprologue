import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { getJobDropdown } from '@/app/core/master-data/job/_requests'
import { initialFilterJob } from '@/app/core/master-data/job/_models'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { KTIcon } from '@/_metronic/helpers/components/KTIcon'
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'


const ApprovalConfigurationListFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
 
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
          <PropagateWrapper>
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Brand:</label>
              <DropdownAsyncSelect
                loadOptions={loadBrand}
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Brand'
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Sub Brand:</label>
              <DropdownAsyncSelect
                loadOptions={loadSubBrand}
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Sub Brand'
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              <DropdownAsyncSelect
                loadOptions={loadOutlet}
                // value={filterValue?.job_id ? { label: filterValue?.job_name, value: filterValue?.job_id } : null}
                // onChange={(e: any) => setFilterValue({ ...filterValue, job_id: e.value, job_name: e.label, set_job_id: true })}
                placeholder='Select Outlet'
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

export { ApprovalConfigurationListFilter }
