import { useEffect, useState } from 'react'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownJob } from './FilterDropdownJob'
import { KTIcon } from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {useQueryRequest} from '../../core/QueryRequestProvider'
import { initialFilterIam } from '@/app/modules/user-management/user-management-list/core/_models'

const FilterUserManagement = () => {
  // const {updateState, state, updateStateBrand} = useMonthlyQueryRequest()
  const {updateState, state} = useQueryRequest()
  const [selectedBrand, setSelectedBrand] = useState<any>(null)
  const [selectedJob, setSelectedJob] = useState<any>(null)

  const resetData = () => {
    // setFilterValue(initialFilter.filter)
    setSelectedBrand(null)
    setSelectedJob(null)
    updateState(initialFilterIam)
  }

  const filterData = () => {
    updateState({
      filter: {
        ...state.filter,
        set_brand_id: Boolean(selectedBrand),
        brand_id: selectedBrand.value || '',
        set_job_id: Boolean(selectedJob),
        job_id: selectedJob.value || ''
      },
      ...updateState,
    })
  }

  useEffect(() => {
    // const currentYear = new Date().getFullYear()
    // const years = Array.from({length: 7}, (_, index) => currentYear - 3 + index)
    // setOptionsYear(years?.map((x) => ({label: x, value: x})))
    // setSelectedYear({value: currentDate.getFullYear(), label: currentDate.getFullYear()})
    // setSelectedMonth(
    //   optionsMonth.find((item) => item.value === (currentDate.getMonth() + 1).toString())
    // )
    // if (state.filter?.brand_name && selectedBrand) {
    //   updateState({
    //     filter: {
    //       ...state.filter,
    //       brand_name: [selectedBrand.label],
    //       months: [Number(selectedMonth.value)],
    //       years: [selectedYear.value],
    //     },
    //     ...updateState,
    //   })
    // }
  }, [selectedBrand])

  return (
    // <>
    //   <div className='d-flex align-items-center'>
    //     <div className='me-4'>
    //       <FilterDropdownBrand
    //         currentValue={selectedBrand || null}
    //         onValueChange={(newValue) => {
    //           if (newValue) {
    //             setSelectedBrand(newValue)
    //           } else {
    //             setSelectedBrand(null)
    //           }
    //         }}
    //       />
    //     </div>
    //     <div className='me-4'>
    //       <FilterDropdownJob
    //         currentValue={selectedJob || null}
    //         onValueChange={(newValue) => {
    //           if (newValue) {
    //             setSelectedJob(newValue)
    //           } else {
    //             setSelectedJob(null)
    //           }
    //         }}
    //       />
    //     </div>
    //     <div className='me-4'>
    //         <button type='button' className='btn btn-primary' onClick={filterData}>
    //           Search
    //         </button>
    //       </div>
    //   </div>
    // </>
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
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px h-500px h-lg-auto w-lg-600px scroll '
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
            <div className='row'>
              <div className='col-12 mb-10'>
                <FilterDropdownBrand
                  currentValue={selectedBrand || null}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setSelectedBrand(newValue)
                    } else {
                      setSelectedBrand(null)
                    }
                  }}
                />
              </div>
              <div className='col-12 mb-10'>
                <FilterDropdownJob
                  currentValue={selectedJob || null}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setSelectedJob(newValue)
                    } else {
                      setSelectedJob(null)
                    }
                  }}
                />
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
          {/* end::Actions */}
        </div>
        {/* end::Content */}
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export default FilterUserManagement
