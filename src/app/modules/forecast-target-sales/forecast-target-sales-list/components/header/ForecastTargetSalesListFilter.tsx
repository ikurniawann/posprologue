import clsx from 'clsx'
import moment from 'moment'
import {useEffect, useState} from 'react'
import {MenuComponent} from '../../../../../../_metronic/assets/ts/components'
import {KTIcon} from '../../../../../../_metronic/helpers'
import {initialFilter} from '../../../core/_models'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'

const ForecastTargetSalesListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [periode, setPeriode] = useState<any>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()

    const currentYear = new Date().getFullYear() - 4
    let currentMonth = new Date().getMonth() + 1
    if (currentMonth > 12) {
      currentMonth = 12
    }
    const periods = [] as any
    for (let index = 0; index < 7; index++) {
      const periodeYear = currentYear + (index + 1)
      periods.push({value: periodeYear, label: periodeYear})
    }
    setPeriode(periods)
  }, [])

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10000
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

  const resetData = () => {
    setSelectedOutlet(null)
    setFilterValue(initialFilter.filter)
    updateState({filter: initialFilter.filter})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      ...updateState,
    })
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
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-350px'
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
              <label className='form-label fs-6 fw-bold'>Year:</label>

              <DropdownSelect
                options={periode}
                placeholder='-'
                value={
                  filterValue?.year ? {label: filterValue.year, value: filterValue.year} : null
                }
                onChange={(e: any) =>
                  setFilterValue({...filterValue, year: e.label, set_year: true})
                }
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              <FilterDropdownOutlet
                placeholder='Select Outlet'
                currentValue={selectedOutlet}
                onValueChange={(newValue) => {
                  setSelectedOutlet(newValue)
                  setFilterValue({
                    ...filterValue,
                    outlet_guid: newValue && newValue.value,
                    set_outlet_guid: Boolean(newValue),
                  })
                }}
                isDisabled={false}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Actions */}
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

export {ForecastTargetSalesListFilter}
