import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { useAuth } from '@/app/modules/auth'
import { optionsMonth } from '@/app/utils'
import { useEffect, useState } from 'react'
import { useDailyQueryRequest } from '../core/DailyQueryRequestProvider'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownEmployee } from './FilterDropdownEmployee'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { FilterDropdownSubBrand } from './FilterDropdownSubBrand'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'
import { KTIcon } from '@/_metronic/helpers'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const FilterDaily = () => {
  const { updateDailyState, state, updateStateBrand } = useDailyQueryRequest()
  const [selectedBrand, setSelectedBrand] = useState<any>(null)
  const [selectedSubBrand, setSelectedSubBrand] = useState<any>(null)
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [selectedMonth, setSelectedMonth] = useState<any>(null)
  const [optionsYear, setOptionsYear] = useState<any>(null)
  const [selectedYear, setSelectedYear] = useState<any>(null)
  const currentDate = new Date()
  const { currentUser } = useAuth()
  const [stateDate, setStateDate] = useState<DatePickerProps>({
    start: moment(),
    end: moment(),
  })

  const { start, end } = stateDate
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setStateDate({ start, end })
    setSelectedMonth(null!)
    setSelectedYear(null!)
  }

  const filterData = () => {
    const formattedFromDateTime = moment(stateDate.start).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDateTime = moment(stateDate.end).format('YYYY-MM-DD') + 'T23:59:59.999999999Z'
    
    updateDailyState({
      filter: {
        ...state.filter,
        brand_name: selectedBrand.label
          ? [selectedBrand.label]
          : [currentUser?.detail_data?.outlet?.brand_name || 'Alaya'],
        set_sub_brand: Boolean(selectedSubBrand),
        sub_brand_name: selectedSubBrand ? [selectedSubBrand.label] : [],
        set_outlet: Boolean(selectedOutlet),
        outlet_name: selectedOutlet ? [selectedOutlet.label] : [],
        months: selectedMonth ? [Number(selectedMonth.value)] : [],
        set_months: Boolean(selectedMonth?.value),
        years: selectedYear ? [Number(selectedYear.value)] : [],
        set_years: Boolean(selectedYear?.value), 
        set_employee_id: Boolean(selectedEmployee),
        employee_id: selectedEmployee ? [selectedEmployee.value] : [],
        set_date_range: !selectedYear && !selectedMonth,
        date_range_from: formattedFromDateTime,
        date_range_to: formattedEndDateTime,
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
    const years = Array.from({ length: 7 }, (_, index) => currentYear - 3 + index)
    setOptionsYear(years?.map((x) => ({ label: x, value: x })))
    setSelectedYear({ value: currentDate.getFullYear(), label: currentDate.getFullYear() })

    setSelectedMonth(
      optionsMonth.find((item) => item.value === (currentDate.getMonth() + 1).toString())
    )

    if (state.filter?.brand_name && selectedBrand) {
      updateStateBrand({
        value: currentUser?.detail_data?.outlet?.brand_id || 'Alaya',
        ...updateStateBrand,
      })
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
                  setSelectedBrand({
                    label: currentUser?.detail_data?.outlet?.brand_name || 'Alaya',
                    value: currentUser?.detail_data?.outlet?.brand_id || 'Alaya',
                  })
                  setSelectedSubBrand(null)
                  updateStateBrand({
                    value: currentUser?.detail_data?.outlet?.brand_id || 'Alaya',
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
              // isClearable
            />
          </div>
          <div className='me-4'>
            <DropdownSelect
              options={optionsYear}
              placeholder='Select Year'
              value={selectedYear}
              onChange={onChangeSelected('year')}
              // isClearable
            />
          </div>
          {/* <div className='me-4'>
            <DateRangePicker
              initialSettings={{
                startDate: new Date(),
                endDate: new Date(),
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
