import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, KTSVG} from '@/_metronic/helpers'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {initialFilterCity} from '@/app/core/commons/city/_models'
import {getCity} from '@/app/core/commons/city/_requests'
import {initialFilterProvince} from '@/app/core/commons/province/_models'
import {getProvince} from '@/app/core/commons/province/_requests'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {initialFilterJob} from '@/app/core/master-data/job/_models'
import {getJobDropdown} from '@/app/core/master-data/job/_requests'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {useQueryRequest} from '@/app/modules/kpi-home/core/QueryRequestProvider'
import {initialFilter as initialFilterKpiEmployee} from '@/app/modules/kpi-home/core/_models'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import clsx from 'clsx'
import moment from 'moment'
import {useCallback, useEffect, useRef, useState} from 'react'
import Select, {components} from 'react-select'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

export const optionsMonth: any[] = [
  {value: 1, label: 'Januari'},
  {value: 2, label: 'Februari'},
  {value: 3, label: 'Maret'},
  {value: 4, label: 'April'},
  {value: 5, label: 'Mei'},
  {value: 6, label: 'Juni'},
  {value: 7, label: 'Juli'},
  {value: 8, label: 'Agustus'},
  {value: 9, label: 'September'},
  {value: 10, label: 'Oktober'},
  {value: 11, label: 'November'},
  {value: 12, label: 'Desember'},
]

const years = moment().diff('2019-01-01', 'years')
const arrYears = Array.from({length: years})
const optionsYear: any[] = arrYears.map((x, i) => ({
  label: 2019 + (arrYears.length - i),
  value: 2019 + (arrYears.length - i),
}))
const initialYear = {label: moment().get('year').toString(), value: moment().get('year').toString()}
const currentMonth = moment().get('month') + 1
const initialMonth = optionsMonth.find((x) => x.value === currentMonth)

const initialFilter: typeof initialFilterKpiEmployee = {
  ...initialFilterKpiEmployee,
  month: [initialMonth],
}

const EmployeeListFilter = () => {
  const closeModalRef = useRef<HTMLDivElement>(null)
  const {updateState, filterValue, setFilterValue} = useQueryRequest()
  console.log({filterValue})
  // const [filterValue, setFilterValue] = useState(initialFilter)
  const [viewBy, setViewBy] = useState<string>('outlet')
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })

  const brandSubBrandRef = useRef<any>({brand: '', brandName: '', subBrand: '', subBrandName: ''})
  const [filterBrandSubBrand, setFilterBrandSubBrand] = useState<any>({
    brand: '',
    brandName: '',
    subBrand: '',
    subBrandName: '',
  })

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterKpiEmployee)
    updateState(initialFilterKpiEmployee)
  }

  const filterData = () => {
    updateState({
      ...filterValue,
      brand_id: filterValue.brand_id?.map((item) => item.value),
      sub_brand_id: filterValue.sub_brand_id?.map((item) => item.value),
      area: filterValue.area?.map((item) => item.value),
      region_id: filterValue.region_id?.map((item) => item.value),
      city_id: filterValue.city_id?.map((item) => item.value),
      outlet_id: filterValue.outlet_id?.map((item) => item.value),
      month: filterValue.month?.map((item) => item.value?.toString()),
      year: filterValue.year?.value?.toString(),
      job_id: filterValue.job_id?.value,
    })

    if (closeModalRef.current) {
      closeModalRef.current.click()
    }
  }

  useEffect(() => {
    if (filterBrandSubBrand.brand && filterBrandSubBrand.subBrand) {
      console.log(filterBrandSubBrand.current)
      setFilterValue({
        ...filterValue,
        brand_id: [
          {label: brandSubBrandRef.current.brandName, value: brandSubBrandRef.current.brand},
        ],
        set_brand_id: true,
        sub_brand_id: [
          {
            label: brandSubBrandRef.current.subBrandName,
            value: brandSubBrandRef.current.subBrand,
          },
        ],
        set_sub_brand_id: true,
      })
      updateState({
        ...filterValue,
        brand_id: [filterBrandSubBrand.brand],
        set_brand_id: true,
        sub_brand_id: [filterBrandSubBrand.subBrand],
        set_sub_brand_id: true,
        month: filterValue?.month?.map((x) => x.value?.toString()),
        year: filterValue?.year?.value?.toString(),
      })
    }
  }, [filterBrandSubBrand])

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

      if ((options || []).length > 0) {
        brandSubBrandRef.current = {
          ...brandSubBrandRef.current,
          brand: options?.[0]?.value || '',
          brandName: options?.[0]?.label || '',
        }
        setFilterBrandSubBrand(brandSubBrandRef.current)
      }

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadJob = async (inputValue: any) => {
    try {
      const requestBody = initialFilterJob
      requestBody!.filter!.set_job_title = inputValue !== ''
      requestBody!.filter!.job_title = inputValue
      const data = await getJobDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.job_title,
        job_level: 'Job 1',
        // job_level: item?.level?.guid,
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

      if ((options || []).length > 0) {
        if ((options || []).length > 0) {
          brandSubBrandRef.current = {
            ...brandSubBrandRef.current,
            subBrand: options?.[0]?.value || '',
            subBrandName: options?.[0]?.label || '',
          }
          setFilterBrandSubBrand(brandSubBrandRef.current)
        }
      }

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadRegion = async (inputValue: any) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10000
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
    try {
      const requestBody = initialFilterCity
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10000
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

  const handleChangeFilter = useCallback(
    (field: string) => (e: any) => {
      if (field === 'job_id') {
        setFilterValue((prevState) => ({
          ...prevState,
          [`set_${field}`]: e.value !== '' ? true : false,
          [field]: e,
        }))
      } else if (field === 'year') {
        setFilterValue((prevState) => ({
          ...prevState,
          [`set_${field}`]: Boolean(e) ? true : false,
          [field]: e,
        }))
      } else {
        setFilterValue((prevState) => ({
          ...prevState,
          [`set_${field}`]: e.length > 0 ? true : false,
          [field]: e,
        }))
      }
    },
    [filterValue]
  )

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-bs-toggle='modal'
        data-bs-target='#kt_modal_1'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div className='modal fade' tabIndex={-1} id='kt_modal_1'>
        <div className='modal-dialog min-w-800px'>
          <div className='modal-content'>
            <div className='modal-header justify-end'>
              <div className='col-11'></div>
              <div className='col-1'>
                <div
                  className='btn btn-icon btn-sm btn-active-light-primary ms-4'
                  data-bs-dismiss='modal'
                  id='closeModal'
                  ref={closeModalRef}
                  aria-label='Close'
                >
                  <KTSVG
                    path='/media/icons/duotune/arrows/arr061.svg'
                    className='svg-icon svg-icon-2x'
                  />
                </div>
              </div>
            </div>
            <div className='modal-body'>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Job</h5>
                </div>
                <div className='col-10'>
                  <DropdownAsyncSelect
                    loadOptions={loadJob}
                    value={filterValue.job_id}
                    onChange={handleChangeFilter('job_id')}
                    placeholder='All Job'
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Brand</h5>
                </div>
                <div className='col-10'>
                  <DropdownAsyncSelect
                    loadOptions={loadBrand}
                    value={filterValue.brand_id}
                    onChange={handleChangeFilter('brand_id')}
                    placeholder='All Brand'
                    isMulti
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Sub-Brand</h5>
                </div>
                <div className='col-10'>
                  <DropdownAsyncSelect
                    loadOptions={loadSubBrand}
                    value={filterValue.sub_brand_id}
                    onChange={handleChangeFilter('sub_brand_id')}
                    placeholder='All Sub Brand'
                    isMulti
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Area</h5>
                </div>
                <div className='col-10'>
                  <Select
                    styles={{
                      control: (provided) => ({
                        ...provided,
                        border: 'none',
                      }),
                    }}
                    components={{
                      IndicatorSeparator: null,
                      DropdownIndicator: null,
                      Control: (props) => (
                        <components.Control
                          {...props}
                          className={clsx(
                            props.className,
                            'form-select form-select-solid py-1 px-1 border-0 bg-white'
                          )}
                        />
                      ),
                      Placeholder: (props) => (
                        <components.Placeholder {...props} className={clsx(props.className)} />
                      ),
                      SelectContainer: (props) => (
                        <components.SelectContainer
                          {...props}
                          className={clsx(props.className, 'border border-gray-300 rounded')}
                        />
                      ),
                      Input: (props) => <components.Input {...props} />,
                    }}
                    isMulti
                    className='min-w-200px'
                    placeholder='All Area'
                    value={filterValue.area}
                    onChange={handleChangeFilter('area')}
                    // isDisabled={isDisabled}
                    // placeholder='Tipe fasilitas'
                    options={optionsArea}
                    // onBlur={onBlur}
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Region</h5>
                </div>
                <div className='col-10'>
                  <DropdownAsyncSelect
                    loadOptions={loadRegion}
                    value={filterValue.region_id}
                    onChange={handleChangeFilter('region_id')}
                    placeholder='All Region'
                    isMulti
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>City</h5>
                </div>
                <div className='col-10'>
                  <DropdownAsyncSelect
                    loadOptions={loadCity}
                    value={filterValue.city_id}
                    onChange={handleChangeFilter('city_id')}
                    placeholder='All City'
                    isMulti
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Outlet</h5>
                </div>
                <div className='col-10'>
                  <DropdownAsyncSelect
                    loadOptions={loadOutlet}
                    value={filterValue.outlet_id}
                    onChange={handleChangeFilter('outlet_id')}
                    placeholder='All Outlet'
                    isMulti
                  />
                </div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <div className='col-2'>
                  <h5 className='modal-title'>Month</h5>
                </div>
                <div className='col-10'>
                  <Select
                    styles={{
                      control: (provided) => ({
                        ...provided,
                        border: 'none',
                      }),
                    }}
                    components={{
                      IndicatorSeparator: null,
                      DropdownIndicator: null,
                      Control: (props) => (
                        <components.Control
                          {...props}
                          className={clsx(
                            props.className,
                            'form-select form-select-solid py-1 px-1 border-0 bg-white'
                          )}
                        />
                      ),
                      Placeholder: (props) => (
                        <components.Placeholder {...props} className={clsx(props.className)} />
                      ),
                      SelectContainer: (props) => (
                        <components.SelectContainer
                          {...props}
                          className={clsx(props.className, 'border border-gray-300 rounded')}
                        />
                      ),
                      Input: (props) => <components.Input {...props} />,
                    }}
                    className='w-full'
                    options={optionsMonth}
                    defaultValue={initialMonth}
                    onChange={handleChangeFilter('month')}
                    placeholder='Month'
                    isMulti
                  />
                </div>
              </div>
              <div className='d-flex align-items-center'>
                <div className='col-2'>
                  <h5 className='modal-title'>Year</h5>
                </div>
                <div className='col-10'>
                  <Select
                    styles={{
                      control: (provided) => ({
                        ...provided,
                        border: 'none',
                      }),
                    }}
                    components={{
                      IndicatorSeparator: null,
                      DropdownIndicator: null,
                      Control: (props) => (
                        <components.Control
                          {...props}
                          className={clsx(
                            props.className,
                            'form-select form-select-solid py-1 px-1 border-0 bg-white'
                          )}
                        />
                      ),
                      Placeholder: (props) => (
                        <components.Placeholder {...props} className={clsx(props.className)} />
                      ),
                      SelectContainer: (props) => (
                        <components.SelectContainer
                          {...props}
                          className={clsx(props.className, 'border border-gray-300 rounded')}
                        />
                      ),
                      Input: (props) => <components.Input {...props} />,
                    }}
                    defaultValue={initialYear}
                    onChange={handleChangeFilter('year')}
                    options={optionsYear}
                    placeholder='Year'
                  />
                </div>
              </div>
            </div>

            <div className='modal-footer'>
              <button
                type='button'
                className='btn btn-light'
                data-bs-dismiss='modal'
                onClick={() => resetData()}
              >
                Cancel
              </button>
              <button type='button' className='btn btn-info' onClick={() => filterData()}>
                <KTIcon iconName='filter' className='fs-2' />
                Filter
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export {EmployeeListFilter}
