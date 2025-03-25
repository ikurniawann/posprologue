import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, KTSVG } from '@/_metronic/helpers'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { initialFilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'
import { initialFilterProvince } from '@/app/core/commons/province/_models'
import { getProvince } from '@/app/core/commons/province/_requests'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { getProductCategories } from '@/app/modules/product-category/core/_requests'
import { initialFilter } from '@/app/modules/product/core/_models'
import { useQueryRequest } from '@/app/modules/sales-by-product/sales-by-product-list/core/QueryRequestProvider'
import { initialFilterReportByProduct } from '@/app/modules/sales-by-product/sales-by-product-list/core/_models'
import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useRef, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import Select, { components } from 'react-select'
import { SalesByProductListExport } from './SalesByProductListExport'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const SalesByProductListFilter = () => {
  const closeModalRef = useRef<HTMLDivElement>(null)
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterReportByProduct)
  const [viewBy, setViewBy] = useState<string>('outlet')
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
    setFilterValue((prevState) => ({
      ...prevState,
      start_date: start.format('YYYY-MM-DD'),
      end_date: end.format('YYYY-MM-DD'),
    }))
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterReportByProduct)
    updateState(initialFilterReportByProduct)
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
      param_product_category_id: filterValue.param_product_category_id?.map((item) => item.value),
      view_by: viewBy,
    })

    if (closeModalRef.current) {
      closeModalRef.current.click()
    }
  }

  const loadOutlet = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsOutlet: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadOutlet(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadCategory = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilter
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getProductCategories(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.id,
          label: item.name,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsCategory: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadCategory(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadBrand = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Brand'
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.value,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsBrand: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadBrand(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadSubBrand = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Sub Brand'
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.value,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsSubBrand: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadSubBrand(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadRegion = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.provinsi_id,
          label: item.name,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsRegion: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadRegion(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadCity = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterCity
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.city_id,
          label: item.name,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsCity: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadCity(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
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
          {filterValue?.brand_id?.map((brand_id, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Brand : {brand_id.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.brand_id
                      ?.slice(0, index)
                      .concat(filterValue?.brand_id.slice(index + 1))
                    filterValue.brand_id = updatedItems
                    filterValue.set_brand_id = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      brand_id: filterValue.brand_id,
                      set_brand_id: filterValue.set_brand_id,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.sub_brand_id?.map((sub_brand, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Sub Brand : {sub_brand.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.sub_brand_id
                      ?.slice(0, index)
                      .concat(filterValue?.sub_brand_id.slice(index + 1))
                    filterValue.sub_brand_id = updatedItems
                    filterValue.set_sub_brand_id = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      sub_brand_id: filterValue.sub_brand_id,
                      set_sub_brand_id: filterValue.set_sub_brand_id,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.area?.map((area, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Area : {area.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.area
                      ?.slice(0, index)
                      .concat(filterValue?.area.slice(index + 1))
                    filterValue.area = updatedItems
                    filterValue.set_area = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      area: filterValue.area,
                      set_area: filterValue.set_area,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.region_id?.map((region, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Region : {region.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.region_id
                      ?.slice(0, index)
                      .concat(filterValue?.region_id.slice(index + 1))
                    filterValue.region_id = updatedItems
                    filterValue.set_region_id = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      region_id: filterValue.region_id,
                      set_region_id: filterValue.set_region_id,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.city_id?.map((city, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                City : {city.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.city_id
                      ?.slice(0, index)
                      .concat(filterValue?.city_id.slice(index + 1))
                    filterValue.city_id = updatedItems
                    filterValue.set_city_id = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      city_id: filterValue.city_id,
                      set_city_id: filterValue.set_city_id,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
          {filterValue?.outlet_id?.map((outlet, index) => {
            return (
              <span className='badge badge-pill badge-light me-5 mb-3'>
                Outlet : {outlet.label}
                <div
                  className='cursor-pointer'
                  onClick={() => {
                    const updatedItems = filterValue?.outlet_id
                      ?.slice(0, index)
                      .concat(filterValue?.outlet_id.slice(index + 1))
                    filterValue.outlet_id = updatedItems
                    filterValue.set_outlet_id = (updatedItems ?? []).length > 0
                    setFilterValue({
                      ...filterValue,
                      outlet_id: filterValue.outlet_id,
                      set_outlet_id: filterValue.set_outlet_id,
                    })
                    filterData()
                  }}
                >
                  <span className='ki-solid ki-cross fs-2x' />
                </div>
              </span>
            )
          })}
        </div>
        {((filterValue.brand_id! ?? []).length > 0 ||
          (filterValue.sub_brand_id! ?? []).length > 0 ||
          (filterValue.area! ?? []).length > 0 ||
          (filterValue.region_id! ?? []).length > 0 ||
          (filterValue.city_id! ?? []).length > 0 ||
          (filterValue.outlet_id! ?? []).length > 0) && (
          <div
            className='col-auto me-5 d-flex align-items-center h6 text-muted cursor-pointer'
            onClick={() => resetData()}
          >
            <u>Clear All</u>
          </div>
        )}
        {/* begin::Filter Button */}
        <div className='col-auto d-flex align-items-center'>
          <button
            // disabled={isLoading}
            type='button'
            className='btn btn-light-primary col-auto'
            data-bs-toggle='modal'
            data-bs-target='#kt_modal_1'
          >
            <KTIcon iconName='filter' className='fs-2' />
            Filter
          </button>
          {/* Export Button */}
          <SalesByProductListExport filter={filterValue!} />
        </div>
        {/* end::Filter Button */}
        {/* begin::SubMenu */}
        <div className='modal fade' tabIndex={-1} id='kt_modal_1'>
          <div className='modal-dialog min-w-800px'>
            <div className='modal-content'>
              <div className='modal-header'>
                <div className='col-2'>
                  <h5 className='modal-title'>View By</h5>
                </div>
                <div className='col-9'>
                  <button
                    onClick={() => setViewBy('brand')}
                    className={`btn border border-primary me-2 ${
                      viewBy === 'brand' ? 'bg-primary text-white' : ''
                    }`}
                  >
                    Brand
                  </button>
                  <button
                    onClick={() => setViewBy('subbrand')}
                    className={`btn border border-primary me-2 ${
                      viewBy === 'subbrand' ? 'bg-primary text-white' : ''
                    }`}
                  >
                    Sub-Brand
                  </button>
                  <button
                    onClick={() => setViewBy('area')}
                    className={`btn border border-primary me-2 ${
                      viewBy === 'area' ? 'bg-primary text-white' : ''
                    }`}
                  >
                    Area
                  </button>
                  <button
                    onClick={() => setViewBy('region')}
                    className={`btn border border-primary me-2 ${
                      viewBy === 'region' ? 'bg-primary text-white' : ''
                    }`}
                  >
                    Region
                  </button>
                  <button
                    onClick={() => setViewBy('city')}
                    className={`btn border border-primary me-2 ${
                      viewBy === 'city' ? 'bg-primary text-white' : ''
                    }`}
                  >
                    City
                  </button>
                  <button
                    onClick={() => setViewBy('outlet')}
                    className={`btn border border-primary me-2 ${
                      viewBy === 'outlet' ? 'bg-primary text-white' : ''
                    }`}
                  >
                    Outlet
                  </button>
                </div>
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
                    <h5 className='modal-title'>Brand</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsBrand}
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
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsSubBrand}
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
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsRegion}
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
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsCity}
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
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsOutlet}
                      value={filterValue.outlet_id}
                      onChange={handleChangeFilter('outlet_id')}
                      placeholder='All Outlet'
                      isMulti
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className='modal-title'>Category</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsCategory}
                      value={filterValue.param_product_category_id}
                      onChange={handleChangeFilter('param_product_category_id')}
                      placeholder='All Category'
                      isMulti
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
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export { SalesByProductListFilter }

