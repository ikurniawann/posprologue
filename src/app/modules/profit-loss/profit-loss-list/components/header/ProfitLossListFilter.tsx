import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, KTSVG } from '@/_metronic/helpers'
import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useRef, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import Select, { components } from 'react-select'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { useAuth } from '@/app/modules/auth'
import { FilterDropdownBrand } from './FilterDropdownBrand'
import { FilterDropdownCity } from './FilterDropdownCity'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { FilterDropdownRegion } from './FilterDropdownRegion'
import { FilterDropdownSubBrand } from './FilterDropdownSubBrand'
import { useQueryClient } from 'react-query'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsArea = [
  { value: 'WIB', label: 'WIB' },
  { value: 'WITA', label: 'WITA' },
  { value: 'WIT', label: 'WIT' },
]

const ProfitLossListFilter = () => {
  const closeModalRef = useRef<HTMLDivElement>(null)
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter)
  const [viewBy, setViewBy] = useState<string>('outlet')
  const [state, setState] = useState<DatePickerProps>({
    start: moment().local(),
    end: moment().local(),
  })
  const { currentUser } = useAuth()
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'
  const [selectedBrand, setSelectedBrand] = useState<any>(null)
  const [selectedSubBrand, setSelectedSubBrand] = useState<any>(null)
  const [selectedRegion, setSelectedRegion] = useState<any>(null)
  const [selectedCity, setSelectedCity] = useState<any>(null)
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({ start, end })
    setFilterValue((prevState) => ({
      ...prevState,
      journal_date_from: start.toDate(),
      journal_date_to: end.toDate(),
      set_journal_date_range: true
    }))
  }

  const { start, end } = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  useEffect(() => {

    const outlet = currentUser?.detail_data?.outlet

    if (outlet?.outlet_id) {
      const updatedItems = [{ label: outlet.outlet_name, value: outlet.outlet_id }];
      filterValue.outlet_id_array = updatedItems
      filterValue.set_outlet = Boolean(filterValue.outlet_id_array)
      setSelectedOutlet(updatedItems)
      setFilterValue({ ...filterValue, outlet_id_array: filterValue.outlet_id_array, set_outlet: Boolean(filterValue.outlet_id_array) })
      filterData()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])

  const resetData = (reset?: boolean) => {
    setSelectedBrand(null)
    setSelectedSubBrand(null)
    setSelectedRegion(null)
    setSelectedCity(null)
    setSelectedOutlet(null)
    if (reset) {
      setFilterValue({
        ...initialFilter,
        set_outlet: false, 
        journal_date_from: start.toDate(),
        journal_date_to: end.toDate(),
      })
      updateState({
        ...initialFilter, 
        set_outlet: false,
        journal_date_from: start.toDate(),
        journal_date_to: end.toDate(),
      })
    }
  }

  const queryClient = useQueryClient()

  const filterData = () => {
    queryClient.invalidateQueries()
    const formattedFromDateTime = moment(state.start).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDateTime = moment(state.end).format('YYYY-MM-DD') + 'T23:59:59.999999999Z'

    updateState({
      ...filterValue,
      brand_id_array: filterValue.brand_id_array?.map((item) => item.value),
      set_brand_id: (filterValue?.brand_id_array?.map((item) => item.value) ?? []).length > 0,
      sub_brand_id_array: filterValue.sub_brand_id_array?.map((item) => item.value),
      set_sub_brand: (filterValue.sub_brand_id_array?.map((item) => item.value) ?? []).length > 0,
      outlet_area_array: filterValue.outlet_area_array?.map((item) => item.value),
      set_outlet_area: (filterValue.outlet_area_array?.map((item) => item.value) ?? []).length > 0,
      region_id_array: filterValue.region_id_array?.map((item) => item.value),
      set_region: (filterValue.region_id_array?.map((item) => item.value) ?? []).length > 0,
      city_id_array: filterValue.city_id_array?.map((item) => item.value),
      set_city: (filterValue.city_id_array?.map((item) => item.value) ?? []).length > 0,
      outlet_id_array: filterValue.outlet_id_array?.map((item) => item.value),
      set_outlet: (filterValue.outlet_id_array?.map((item) => item.value) ?? []).length > 0,
      journal_date_from : formattedFromDateTime,
      journal_date_to : formattedEndDateTime,
      set_journal_date_range: true,
      // view_by: viewBy
    })

    if (closeModalRef.current) {
      closeModalRef.current.click()
    }
  }

  const handleChangeFilter = (field: string) => (e: any) => {
    setFilterValue((prevState) => ({
      ...prevState,
      [`set_${field}`]: e.length > 0 ? true : false,
      [field]: e,
    }))
  }

  return (
    <>
      <div className='d-flex'>
        <div>
          {filterValue?.brand_id_array?.map((brand_id, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Brand : {brand_id.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.brand_id_array
                      ?.slice(0, index)
                      .concat(filterValue?.brand_id_array.slice(index + 1))
                    filterValue.brand_id_array = updatedItems
                    filterValue.set_brand_id = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      brand_id_array: filterValue.brand_id_array,
                      set_brand_id: filterValue.set_brand_id,
                    })
                    setSelectedBrand(updatedItems)
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.sub_brand_id_array?.map((sub_brand, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Sub Brand : {sub_brand.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.sub_brand_id_array
                      ?.slice(0, index)
                      .concat(filterValue?.sub_brand_id_array.slice(index + 1))
                    filterValue.sub_brand_id_array = updatedItems
                    filterValue.set_sub_brand = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      sub_brand_id_array: filterValue.sub_brand_id_array,
                      set_sub_brand: filterValue.set_sub_brand,
                    })
                    setSelectedSubBrand(updatedItems)
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.outlet_area_array?.map((area, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Area : {area.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.outlet_area_array
                      ?.slice(0, index)
                      .concat(filterValue?.outlet_area_array.slice(index + 1))
                    filterValue.outlet_area_array = updatedItems
                    filterValue.set_outlet_area = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      outlet_area_array: filterValue.outlet_area_array,
                      set_outlet_area: filterValue.set_outlet_area,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.region_id_array?.map((region, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Region : {region.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.region_id_array
                      ?.slice(0, index)
                      .concat(filterValue?.region_id_array.slice(index + 1))
                    filterValue.region_id_array = updatedItems
                    filterValue.set_region = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      region_id_array: filterValue.region_id_array,
                      set_region: filterValue.set_region,
                    })
                    setSelectedRegion(updatedItems)
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.city_id_array?.map((city, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                City : {city.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.city_id_array
                      ?.slice(0, index)
                      .concat(filterValue?.city_id_array.slice(index + 1))
                    filterValue.city_id_array = updatedItems
                    filterValue.set_city = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      city_id_array: filterValue.city_id_array,
                      set_city: filterValue.set_city,
                    })
                    setSelectedCity(updatedItems)
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.outlet_id_array?.map((outlet, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Outlet : {outlet.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.outlet_id_array
                      ?.slice(0, index)
                      .concat(filterValue?.outlet_id_array.slice(index + 1))
                    filterValue.outlet_id_array = updatedItems
                    filterValue.set_outlet = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      outlet_id_array: filterValue.outlet_id_array,
                      set_outlet: filterValue.set_outlet,
                    })
                    setSelectedOutlet(updatedItems)
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {state.start && (
            <span className='badge badge-pill badge-light me-5 mb-3'>
              Date : {moment(state.start).format('DD MMMM yyyy')} -{' '}
              {moment(state.end).format('DD MMMM yyyy')}
              <div
                className='cursor-pointer'
                onClick={() => {
                  // const updatedItems = filterValue?.outlet_id?.slice(0, index).concat(filterValue?.outlet_id.slice(index + 1));
                  // filterValue.outlet_id = updatedItems
                  // filterValue.set_outlet_id = (updatedItems ?? []).length > 0
                  // setFilterValue({ ...filterValue, outlet_id: filterValue.outlet_id, set_outlet_id: filterValue.set_outlet_id })
                  // filterData()
                }}
              >
                {/* <span className="ki-solid ki-cross fs-2x" /> */}
              </div>
            </span>
          )}
        </div>
        {((filterValue.brand_id_array! ?? []).length > 0 ||
          (filterValue.sub_brand_id_array! ?? []).length > 0 ||
          (filterValue.outlet_area_array! ?? []).length > 0 ||
          (filterValue.region_id_array! ?? []).length > 0 ||
          (filterValue.city_id_array! ?? []).length > 0 ||
          (filterValue.outlet_id_array! ?? []).length > 0) && (
            <div
              className='col-auto me-5 d-flex align-items-center h6 text-muted cursor-pointer'
              onClick={() => resetData(true)}
            >
              <u>Clear All</u>
            </div>
          )}
        {/* begin::Filter Button */}
        <div className='col-auto d-flex align-items-center'>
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
        </div>
        {/* end::Filter Button */}
        {/* begin::SubMenu */}
        <div className='modal fade' tabIndex={-1} id='kt_modal_1'>
          <div className='modal-dialog min-w-800px'>
            <div className='modal-content'>
              <div className='modal-header'>
                <div className='col-12 d-flex justify-content-end'>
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
                    <h5 className='modal-title'>Brand</h5>
                  </div>
                  <div className='col-10'>
                    <FilterDropdownBrand
                      placeholder='All Brand'
                      currentValue={selectedBrand}
                      onValueChange={(newValue) => {
                        setSelectedBrand(newValue)
                        setFilterValue({
                          ...filterValue,
                          brand_id_array: newValue,
                          set_brand_id: Boolean(newValue),
                        })
                      }}
                      isDisabled={false}
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className='modal-title'>Sub-Brand</h5>
                  </div>
                  <div className='col-10'>
                    <FilterDropdownSubBrand
                      placeholder='All Sub Brand'
                      currentValue={selectedSubBrand}
                      onValueChange={(newValue) => {
                        setSelectedSubBrand(newValue)
                        setFilterValue({
                          ...filterValue,
                          sub_brand_id_array: newValue,
                          set_brand_id: Boolean(newValue),
                        })
                      }}
                      isDisabled={false}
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
                      value={filterValue.outlet_area_array}
                      onChange={handleChangeFilter('outlet_area_array')}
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
                    <FilterDropdownRegion
                      placeholder='All Region'
                      currentValue={selectedRegion}
                      onValueChange={(newValue) => {
                        setSelectedRegion(newValue)
                        setFilterValue({
                          ...filterValue,
                          region_id_array: newValue,
                          set_region: Boolean(newValue),
                        })
                      }}
                      isDisabled={false}
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className='modal-title'>City</h5>
                  </div>
                  <div className='col-10'>
                    <FilterDropdownCity
                      placeholder='All City'
                      currentValue={selectedCity}
                      onValueChange={(newValue) => {
                        setSelectedCity(newValue)
                        setFilterValue({
                          ...filterValue,
                          city_id_array: newValue,
                          set_city: Boolean(newValue),
                        })
                      }}
                      isDisabled={false}
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className='modal-title'>Outlet</h5>
                  </div>
                  <div className='col-10'>
                    <FilterDropdownOutlet
                      placeholder='All Outlet'
                      currentValue={selectedOutlet}
                      onValueChange={(newValue) => {
                        setSelectedOutlet(newValue)
                        setFilterValue({
                          ...filterValue,
                          outlet_id_array: newValue,
                          set_outlet: Boolean(newValue),
                        })
                      }}
                      isDisabled={false}
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center'>
                  <div className='col-2'>
                    <h5 className='modal-title'>Date</h5>
                  </div>
                  <div className='col-10'>
                    <DateRangePicker
                      initialSettings={{
                        startDate: state.start.toDate(),
                        endDate: state.end.toDate(),
                        ranges: {
                          Today: [moment().toDate(), moment().toDate()],
                          Yesterday: [
                            moment().subtract(1, 'days').toDate(),
                            moment().subtract(1, 'days').toDate(),
                          ],
                          'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                          'Last 30 Days': [
                            moment().subtract(29, 'days').toDate(),
                            moment().toDate(),
                          ],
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
                  </div>
                </div>
              </div>

              <div className='modal-footer'>
                <button
                  type='button'
                  className='btn btn-light'
                  data-bs-dismiss='modal'
                  onClick={() => resetData(false)}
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
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export { ProfitLossListFilter }
