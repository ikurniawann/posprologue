import { CreatableDropdownSelect } from '@/_metronic/partials/content/dropdown-select/CreatableDropdownSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroupFilled } from '@/_metronic/partials/content/input-group/InputGroup'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { useEffect, useState } from 'react'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { KTIcon } from '../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { initialFilterOutlet } from '../../../core/_models'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownCity } from './FilterDropdownCity'
import { FilterDropdownProvince } from './FilterDropdownProvince'
import { FilterDropdownSubBrand } from './FilterDropdownSubBrand'
import { OutletListExport } from './OutletListExport'

const optionsArea = [
  { value: 'WIB', label: 'WIB' },
  { value: 'WITA', label: 'WITA' },
  { value: 'WIT', label: 'WIT' },
]

const OutletListFilter = () => {
  const { updateState, updateStateBrand, updateStateProvince } = useQueryRequest()
  const { isLoading } = useQueryResponse()

  const [outletName, setOutletName] = useState<string>('')
  const [area, setArea] = useState<string>('')
  const [selectedBrand, setSelectedBrand] = useState<any>(null)
  const [selectedSubBrand, setSelectedSubBrand] = useState<any>(null)
  const [selectedArea, setSelectedArea] = useState<any>(null)
  const [selectedRegion, setSelectedRegion] = useState<any>(null)
  const [selectedCity, setSelectedCity] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setOutletName('')
    setArea('')
    setSelectedBrand(null)
    setSelectedSubBrand(null)
    setSelectedArea(null)
    setSelectedRegion(null)
    setSelectedCity(null)
    updateStateBrand({
      value: '',
      ...updateStateBrand,
    })
    updateStateProvince({
      value: '',
      ...updateStateProvince,
    })
    updateState({
      filter: {
        ...initialFilterOutlet.filter,
        name: '',
        set_name: false,
        set_brand_id: false,
        brand_id: '',
        set_sub_brand_id: false,
        sub_brand_id: '',
        set_region_id: false,
        region_id: '',
        set_city_id: false,
        city_id: '',
      },
      page: 1,
      ...updateState,
    })
  }

  const filterData = () => {
    updateState({
      filter: {
        ...initialFilterOutlet.filter,
        name: outletName,
        set_name: Boolean(outletName),
        set_brand_id: Boolean(selectedBrand),
        brand_id: selectedBrand && selectedBrand.value,
        set_sub_brand_id: Boolean(selectedSubBrand),
        sub_brand_id: selectedSubBrand && selectedSubBrand.value,
        set_region_id: Boolean(selectedRegion),
        region_id: selectedRegion && selectedRegion.value,
        set_city_id: Boolean(selectedCity),
        city_id: selectedCity && selectedCity.value,
      },
      page: 1,
      ...updateState,
    })
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'area') {
      setSelectedArea(value)
    }
  }

  return (
    <>
      <button
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-900px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              <div className='col-12 col-lg-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet Name:</label>
                  <InputGroupFilled
                    placeholder='Outlet Name'
                    value={outletName}
                    type='filled'
                    onChange={(e) => setOutletName(e.target.value)}
                  />
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Brand:</label>
                  <FilterDropdownBrand
                    currentValue={selectedBrand || null}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setSelectedBrand(newValue)
                        setSelectedSubBrand(null)
                        updateStateBrand({
                          value: newValue.value,
                          ...updateStateBrand,
                        })
                      } else {
                        setSelectedBrand(null)
                        setSelectedSubBrand(null)
                        updateStateBrand({
                          value: '',
                          ...updateStateBrand,
                        })
                      }
                    }}
                  />
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Sub Brand:</label>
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
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Area:</label>
                  <DropdownSelect
                    options={optionsArea}
                    value={selectedArea}
                    onChange={onChangeSelected('area')}
                    isClearable
                    placeholder='Select Area'
                    type='filled'
                  />
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Region:</label>
                  <FilterDropdownProvince
                    currentValue={selectedRegion || null}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setSelectedRegion(newValue)
                        setSelectedCity(null)
                        updateStateProvince({
                          value: newValue.value,
                          ...updateStateProvince,
                        })
                      } else {
                        setSelectedRegion(null)
                        setSelectedCity(null)
                        updateStateProvince({
                          value: '',
                          ...updateStateProvince,
                        })
                      }
                    }}
                  />
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>City:</label>
                  <FilterDropdownCity
                    key={JSON.stringify(selectedRegion)}
                    currentValue={selectedCity || null}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setSelectedCity(newValue)
                      } else {
                        setSelectedCity(null)
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </PropagateWrapper>
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
            >
              Reset
            </button>
            <button
              disabled={isLoading}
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
      <OutletListExport filter={{
        ...initialFilterOutlet.filter,
        name: outletName,
        set_name: Boolean(outletName),
        set_brand_id: Boolean(selectedBrand),
        brand_id: selectedBrand && selectedBrand.value,
        set_sub_brand_id: Boolean(selectedSubBrand),
        sub_brand_id: selectedSubBrand && selectedSubBrand.value,
        set_region_id: Boolean(selectedRegion),
        region_id: selectedRegion && selectedRegion.value,
        set_city_id: Boolean(selectedCity),
        city_id: selectedCity && selectedCity.value,
      }} />
    </>
  )
}

export { OutletListFilter }
