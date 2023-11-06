import { useEffect, useState } from 'react'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownJob } from './FilterDropdownJob'

const FilterUserManagement = () => {
  // const {updateState, state, updateStateBrand} = useMonthlyQueryRequest()
  const [selectedBrand, setSelectedBrand] = useState<any>(null)
  const [selectedJob, setSelectedJob] = useState<any>(null)

  const filterData = () => {
    // updateState({
    //   filter: {
    //     ...state.filter,
    //     brand_name: selectedBrand.label ? [selectedBrand.label] : [],
    //     set_sub_brand: Boolean(selectedSubBrand),
    //     sub_brand_name: selectedSubBrand ? [selectedSubBrand.label] : [],
    //     set_outlet: Boolean(selectedOutlet),
    //     outlet_name: selectedOutlet ? [selectedOutlet.label] : [],
    //     months: selectedMonth ? [Number(selectedMonth.value)] : [],
    //     years: selectedYear ? [Number(selectedYear.value)] : [],
    //     set_employee_id: Boolean(selectedEmployee),
    //     employee_id: selectedEmployee ? [selectedEmployee.value] : [],
    //   },
    //   ...updateState,
    // })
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
    <>
      <div className='d-flex align-items-center'>
          <div className='me-4'>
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
          <div className='me-4'>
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
          {/* <div className='me-4'>
            <button type='button' className='btn btn-primary' onClick={filterData}>
              Search
            </button>
          </div> */}
        </div>
    </>
  )
}

export default FilterUserManagement
