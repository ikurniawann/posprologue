import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { useEffect, useState } from 'react'
import { useQueryRequest } from '../core/QueryRequestProvider'
import { useQueryResponse } from '../core/QueryResponseProvider'
import { initialFilter } from '../core/_models'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const ReportTrendAnalysisListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter)
  const {isLoading} = useQueryResponse()
  const [selectedArea, setSelectedArea] = useState<any>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setSelectedOutlet(null)
    setSelectedArea([])
  }

  const filterData = () => {
    updateState(filterValue)
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'area') {
      setSelectedArea(value)

      let statusList: string[] = []
      if (value) {
        value.forEach((element) => {
          statusList.push(element.value)
        })
      }

      setFilterValue({
        ...filterValue,
        area: statusList,
      })
    }
  }

  return (
    <>
      <button
        disabled={isLoading}
        type='button'
        className='btn btn-light-primary me-3'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
        data-kt-menu-static='true'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-600px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>
        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Area:</label>
                  <DropdownSelect
                    options={optionsArea}
                    isMulti
                    value={selectedArea}
                    onChange={onChangeSelected('area')}
                    placeholder='Select Area'
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  <FilterDropdownOutlet
                    placeholder='Select Outlet'
                    currentValue={selectedOutlet || null}
                    onValueChange={(newValue) => {
                      setSelectedOutlet(newValue)
                      setFilterValue({
                        ...filterValue,
                        outlet_id: newValue ? newValue.value : '',
                        set_outlet_id: Boolean(newValue),
                      })
                    }}
                    isDisabled={false}
                  />
                </div>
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
        </div>
      </div>
    </>
  )
}

export { ReportTrendAnalysisListFilter }

