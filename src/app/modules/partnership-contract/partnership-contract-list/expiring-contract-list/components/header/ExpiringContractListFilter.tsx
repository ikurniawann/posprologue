import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {initialFilterCity} from '@/app/core/commons/city/_models'
import {getCity} from '@/app/core/commons/city/_requests'
import {initialFilterProvince} from '@/app/core/commons/province/_models'
import {getProvince} from '@/app/core/commons/province/_requests'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {useEffect, useState} from 'react'
import {MenuComponent} from '../../../../../../../_metronic/assets/ts/components'
import {KTIcon} from '../../../../../../../_metronic/helpers'
import {useQueryRequest} from '../../../../core/ContractQueryRequestProvider'
import {useQueryResponse} from '../../../../core/ContractQueryResponseProvider'
import {initialFilterOutletContract} from '../../../../core/_models'
import {CreatableDropdownSelect} from '@/_metronic/partials/content/dropdown-select/CreatableDropdownSelect'

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const ExpiringContractListFilter = () => {
  const {updateState} = useQueryRequest()
  const {isLoading} = useQueryResponse()

  const [outletName, setOutletName] = useState<string>('')
  const [area, setArea] = useState<string>('')
  const [region, setRegion] = useState<string>('')
  const [city, setCity] = useState<string>('')
  const [brandId, setBrandId] = useState<string>('')
  const [subBrandId, setSubBrandId] = useState<string>('')
  const [selectedBrandName, setSelectedBrandName] = useState<any>([])
  const [selectedSubBrandName, setSelectedSubBrandName] = useState<any>([])
  const [selectedArea, setSelectedArea] = useState<any>([])
  const [selectedRegionName, setSelectedRegionName] = useState<any>([])
  const [selectedCityName, setSelectedCityName] = useState<any>([])
  const [cityRequest, setCityRequest] = useState({
    set_provinsi_id: false,
    provinsi_id: '',
    set_city_id: false,
    city_id: '',
  })

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setOutletName('')
    setArea('')
    setRegion('')
    setCity('')
    setBrandId('')
    setSubBrandId('')
    setSelectedBrandName([])
    setSelectedSubBrandName([])
    setSelectedArea([])
    setSelectedRegionName([])
    setSelectedCityName([])
    setCityRequest({
      ...cityRequest,
      set_provinsi_id: false,
      provinsi_id: '',
    })
    updateState({
      filter: {
        ...initialFilterOutletContract.filter,
        set_outlet_guid: false,
        outlet_guid: '',
        set_partner_organization_guid: false,
        partner_organization_guid: '',
        set_status: false,
        status: [],
        set_date: false,
        start_date: '',
        end_date: '',
        set_expiring_in_month: false,
        expiring_in_month: 2,
      },
      page: 1,
      ...updateState,
    })
  }

  const filterData = () => {
    updateState({
      filter: {
        ...initialFilterOutletContract.filter,
        // name: outletName,
        // set_name: Boolean(outletName),
        // set_brand_id: Boolean(brandId),
        // brand_id: brandId,
        // set_sub_brand_id: Boolean(subBrandId),
        // sub_brand_id: subBrandId,
        // set_region_id: Boolean(region),
        // region_id: region,
        // set_city_id: Boolean(city),
        // city_id: city,
        set_outlet_guid: false,
        outlet_guid: '',
        set_partner_organization_guid: false,
        partner_organization_guid: '',
        set_status: false,
        status: [],
        set_date: false,
        start_date: '',
        end_date: '',
        set_expiring_in_month: false,
        expiring_in_month: 2,
      },
      page: 1,
      ...updateState,
    })
  }

  const loadProvince = async (inputValue: any) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_provinsi_id = inputValue !== ''
      requestBody!.filter!.provinsi_id = inputValue
      const data = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.provinsi_id,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadCity = async (inputValue: any) => {
    console.log(selectedRegionName.value)
    try {
      const requestBody = initialFilterCity
      requestBody!.filter! = cityRequest
      const data = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.city_id,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Brand'
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadSubBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Sub Brand'
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'brand_id') {
      setSelectedBrandName(value)
      setBrandId(value.value || '')
    } else if (name === 'sub_brand_id') {
      setSelectedSubBrandName(value)
      setSubBrandId(value.value || '')
    } else if (name === 'area') {
      setSelectedArea(value)
      setArea(value.value || '')
    } else if (name === 'region_id') {
      setSelectedRegionName(value)
      setRegion(value.value || '')
      setCityRequest({
        ...cityRequest,
        set_provinsi_id: value.value !== 'undefined',
        provinsi_id: value.value,
      })
      setSelectedCityName('')
      setCity('')
    } else if (name === 'city_id') {
      setSelectedCityName(value)
      setCity(value.value || '')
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
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet Name:</label>
              <InputGroup
                placeholder='Outlet Name'
                value={outletName}
                onChange={(e) => setOutletName(e.target.value)}
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Brand:</label>
              <DropdownAsyncSelect
                loadOptions={loadBrand}
                value={selectedBrandName}
                onChange={onChangeSelected('brand_id')}
                placeholder='Select Brand'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Sub Brand:</label>
              <DropdownAsyncSelect
                loadOptions={loadSubBrand}
                value={selectedSubBrandName}
                onChange={onChangeSelected('sub_brand_id')}
                placeholder='Select Sub Brand'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Area:</label>
              <CreatableDropdownSelect
                options={optionsArea}
                value={selectedArea}
                onChange={onChangeSelected('area')}
                placeholder='Select Area'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Region:</label>
              <DropdownAsyncSelect
                loadOptions={loadProvince}
                value={selectedRegionName}
                onChange={onChangeSelected('region_id')}
                placeholder='Select Region'
                data-kt-menu-dismiss='false'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>City:</label>
              <DropdownAsyncSelect
                key={JSON.stringify(selectedRegionName)}
                loadOptions={loadCity}
                value={selectedCityName}
                onChange={onChangeSelected('city_id')}
                placeholder='Select City'
              />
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
    </>
  )
}

export {ExpiringContractListFilter}
