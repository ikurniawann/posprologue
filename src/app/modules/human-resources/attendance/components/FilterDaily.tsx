import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { optionsMonth } from '@/app/utils'
import { useEffect, useState } from 'react'
import { useDailyQueryRequest } from '../core/QueryRequestProvider'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownEmployee } from './FilterDropdownEmployee'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { FilterDropdownSubBrand } from './FilterDropdownSubBrand'

const FilterDaily = () => {
  const {updateState, state} = useDailyQueryRequest()
  const [selectedBrand, setSelectedBrand] = useState<any>([])
  const [selectedSubBrand, setSelectedSubBrand] = useState<any>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>([])
  const [selectedEmployee, setSelectedEmployee] = useState<any>([])
  const [selectedMonth, setSelectedMonth] = useState<any>([])
  const [optionsYear, setOptionsYear] = useState<any>([])
  const [selectedYear, setSelectedYear] = useState<any>([])
  const currentDate = new Date()

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'month') {
      if (value) {
        setSelectedMonth(value)
        updateState({
          filter: {
            ...state.filter,
            months: [Number(value.value)],
          },
          ...updateState,
        })
      } else {
        setSelectedMonth(
          optionsMonth.filter((item) => item.value === (currentDate.getMonth() + 1).toString())
        )
        updateState({
          filter: {
            ...state.filter,
            months: [currentDate.getMonth() + 1],
          },
          ...updateState,
        })
      }
    } else if (name === 'year') {
      if (value) {
        setSelectedYear(value)
        updateState({
          filter: {
            ...state.filter,
            years: [Number(value.value)],
          },
          ...updateState,
        })
      } else {
        setSelectedYear(
          optionsYear.filter((item) => item.value === currentDate.getFullYear().toString())
        )
        updateState({
          filter: {
            ...state.filter,
            years: [currentDate.getFullYear()],
          },
          ...updateState,
        })
      }
    }
  }

  useEffect(() => {
    const currentYear = new Date().getFullYear()
    const years = Array.from({length: 7}, (_, index) => currentYear - 3 + index)
    setOptionsYear(years?.map((x) => ({label: x, value: x})))
    setSelectedYear([{value: currentDate.getFullYear(), label: currentDate.getFullYear()}])

    setSelectedMonth(
      optionsMonth.filter((item) => item.value === (currentDate.getMonth() + 1).toString())
    )

    if (state.filter?.brand_name) {
      updateState({
        filter: {
          ...state.filter,
          months: [Number(currentDate.getMonth() + 1)],
          years: [Number(currentDate.getFullYear())],
        },
        ...updateState,
      })
    }
  }, [])

  return (
    <>
      <div className='bg-white p-8 border-secondary rounded-4 mt-8 mb-8 shadow-wit-2'>
        <div className='d-flex align-items-center'>
          {/* <div>
          <div className='me-4 text-primary fs-3'>
            <span
              className='bi fs-3 bi-chevron-left'
            />
            Back
          </div>
        </div> */}
          <div className='me-4'>
            <FilterDropdownBrand
              currentValue={selectedBrand || null}
              onValueChange={(newValue) => {
                if (newValue) {
                  setSelectedBrand(newValue)
                  if (
                    state.filter?.brand_name &&
                    state.filter.brand_name[0] !== selectedBrand.label
                  ) {
                    updateState({
                      filter: {
                        ...state.filter,
                        brand_name: [newValue.label],
                      },
                      ...updateState,
                    })
                  }
                } else {
                  setSelectedBrand([])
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
                  if (
                    state.filter?.sub_brand_name &&
                    state.filter.sub_brand_name[0] !== selectedSubBrand.label
                  ) {
                    updateState({
                      filter: {
                        ...state.filter,
                        sub_brand_name: [newValue.label],
                        set_sub_brand: Boolean(newValue.label),
                      },
                      ...updateState,
                    })
                  }
                } else {
                  setSelectedSubBrand([])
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
                  updateState({
                    filter: {
                      ...state.filter,
                      outlet_name: [newValue.label],
                      set_outlet: Boolean(newValue.label),
                    },
                    ...updateState,
                  })
                } else {
                  setSelectedOutlet([])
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
                  updateState({
                    filter: {
                      ...state.filter,
                      employee_id: [newValue.value],
                      set_employee_id: Boolean(newValue.value),
                    },
                    ...updateState,
                  })
                } else {
                  setSelectedEmployee([])
                }
              }}
            />
          </div>
          {/* <div className='me-4'>
            <button className='border border-primary py-2 px-6 bg-primary rounded-1 text-white'>
              Search
            </button>
          </div> */}
        </div>
      </div>
    </>
  )
}

export default FilterDaily
