import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { optionsMonth } from '@/app/utils'
import { useEffect, useState } from 'react'
import { useDailyQueryRequest } from '../core/DailyQueryRequestProvider'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownEmployee } from './FilterDropdownEmployee'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { FilterDropdownSubBrand } from './FilterDropdownSubBrand'

const FilterDaily = () => {
  const {updateDailyState, state, updateStateBrand} = useDailyQueryRequest()
  const [selectedBrand, setSelectedBrand] = useState<any>(null)
  const [selectedSubBrand, setSelectedSubBrand] = useState<any>(null)
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [selectedMonth, setSelectedMonth] = useState<any>(null)
  const [optionsYear, setOptionsYear] = useState<any>(null)
  const [selectedYear, setSelectedYear] = useState<any>(null)
  const currentDate = new Date()

  const filterData = () => {
    updateDailyState({
      filter: {
        ...state.filter,
        brand_name: selectedBrand.label ? [selectedBrand.label] : ['Alaya'],
        set_sub_brand: Boolean(selectedSubBrand),
        sub_brand_name: selectedSubBrand ? [selectedSubBrand.label] : [],
        set_outlet: Boolean(selectedOutlet),
        outlet_name: selectedOutlet ? [selectedOutlet.label] : [],
        months: selectedMonth ? [Number(selectedMonth.value)] : [],
        years: selectedYear ? [Number(selectedYear.value)] : [],
        set_employee_id: Boolean(selectedEmployee),
        employee_id: selectedEmployee ? [selectedEmployee.value] : [],
      },
      page: 1,
      ...updateDailyState,
    })
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'month') {
      if (value) {
        setSelectedMonth(value)
      } else {
        setSelectedMonth(
          optionsMonth.find((item) => item.value === (currentDate.getMonth() + 1).toString())
        )
      }
    } else if (name === 'year') {
      if (value) {
        setSelectedYear(value)
      } else {
        setSelectedYear(
          optionsYear.find((item) => item.value === currentDate.getFullYear().toString())
        )
      }
    }
  }

  useEffect(() => {
    const currentYear = new Date().getFullYear()
    const years = Array.from({length: 7}, (_, index) => currentYear - 3 + index)
    setOptionsYear(years?.map((x) => ({label: x, value: x})))
    setSelectedYear({value: currentDate.getFullYear(), label: currentDate.getFullYear()})

    setSelectedMonth(
      optionsMonth.find((item) => item.value === (currentDate.getMonth() + 1).toString())
    )

    if (state.filter?.brand_name && selectedBrand) {
      updateDailyState({
        filter: {
          ...state.filter,
          brand_name: [selectedBrand.label],
          months: [Number(selectedMonth.value)],
          years: [selectedYear.value],
        },
        ...updateDailyState,
      })
    }
  }, [selectedBrand])

  return (
    <>
      <div className='bg-white p-8 border-secondary rounded-4 mt-8 mb-8 shadow-wit-2'>
        <div className='d-flex align-items-center'>
          <div className='me-4'>
            <FilterDropdownBrand
              currentValue={selectedBrand || null}
              onValueChange={(newValue) => {
                if (newValue) {
                  setSelectedBrand(newValue)
                  setSelectedSubBrand(null)
                  updateStateBrand({
                    value: newValue.value,
                    ...updateDailyState,
                  })
                } else {
                  setSelectedBrand({label: 'Alaya', value: 'Alaya'})
                  setSelectedSubBrand(null)
                  updateStateBrand({
                    value: 'Alaya',
                    ...updateDailyState,
                  })
                }
              }}
            />
          </div>
          <div className='me-4'>
            <FilterDropdownSubBrand
              key={JSON.stringify(selectedBrand)}
              currentValue={selectedSubBrand || null}
              onValueChange={(newValue) => {
                if (newValue) {
                  setSelectedSubBrand(newValue)
                } else {
                  setSelectedSubBrand(null)
                }
              }}
            />
          </div>
          <div className='me-4'>
            <FilterDropdownOutlet
              currentValue={selectedOutlet || null}
              onValueChange={(newValue) => {
                if (newValue) {
                  setSelectedOutlet(newValue)
                } else {
                  setSelectedOutlet(null)
                }
              }}
            />
          </div>
          <div className='me-4'>
            <DropdownSelect
              options={optionsMonth}
              value={selectedMonth}
              onChange={onChangeSelected('month')}
              placeholder='Select Month'
            />
          </div>
          <div className='me-4'>
            <DropdownSelect
              options={optionsYear}
              placeholder='Select Year'
              value={selectedYear}
              onChange={onChangeSelected('year')}
            />
          </div>
          <div className='me-4'>
            <FilterDropdownEmployee
              currentValue={selectedEmployee || null}
              onValueChange={(newValue) => {
                if (newValue) {
                  setSelectedEmployee(newValue)
                } else {
                  setSelectedEmployee(null)
                }
              }}
            />
          </div>
          <div className='me-4'>
            <button type='button' className='btn btn-primary' onClick={filterData}>
              Search
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default FilterDaily
