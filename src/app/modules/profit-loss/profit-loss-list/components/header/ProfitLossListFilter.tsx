import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, KTSVG } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { FilterCity, initialFilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'
import { FilterProvince, initialFilterProvince } from '@/app/core/commons/province/_models'
import { getProvince } from '@/app/core/commons/province/_requests'
import { FilterMasterData, initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { FilterOutlet, initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useRef, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import Select, { components } from 'react-select'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { useAuth } from '@/app/modules/auth'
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
  const {currentUser} = useAuth()
  const [state, setState] = useState<DatePickerProps>({
    start: moment().local(),
    end: moment().local(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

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

  const resetData = () => {
    const reset_value = {...initialFilter, outlet_id_array: [], set_outlet: false}
    setFilterValue(reset_value)
    updateState(reset_value)
  }

  const queryClient = useQueryClient()
  
  const filterData = () => {
    updateState(({
      ...filterValue,
      brand_id_array: filterValue.brand_id_array?.map((item) => item.value),
      sub_brand_id_array: filterValue.sub_brand_id_array?.map((item) => item.value),
      outlet_area_array: filterValue.outlet_area_array?.map((item) => item.value),
      region_id_array: filterValue.region_id_array?.map((item) => item.value),
      city_id_array: filterValue.city_id_array?.map((item) => item.value),
      outlet_id_array: filterValue.outlet_id_array?.map((item) => item.value),
      journal_date_from: moment(moment(filterValue?.journal_date_from)?.local().format('yyyy-MM-DD[T]00:00:00[Z]')).toDate(),
      journal_date_to: moment(moment(filterValue?.journal_date_to).format('yyyy-MM-DD[T]23:59:00[Z]')).toDate()
      // view_by: viewBy
    }))
    
    queryClient.invalidateQueries()
    if (closeModalRef.current) {
      closeModalRef.current.click()
    }

  }

  const loadOutlet = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterOutlet.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterOutlet>

      const res = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadOutletOptions: any = async (q, _, additional) => {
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

  const loadBrand = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterMasterData.filter,
          value: search,
          set_value: search?.length > 0,
          set_category: true,
          category: "Brand"
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterMasterData>

      const res = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadBrandOptions: any = async (q, _, additional) => {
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

  const loadSubBrand = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterMasterData.filter,
          value: search,
          set_value: search?.length > 0,
          set_category: true,
          category: "Sub Brand"
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterMasterData>

      const res = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadSubBrandOptions: any = async (q, _, additional) => {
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

  const loadRegion = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterProvince.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterProvince>

      const res = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.provinsi_id,
        label: item.name,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadRegionOptions: any = async (q, _, additional) => {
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

  const loadCity = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterCity.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterCity>

      const res = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.city_id,
        label: item.name,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadCityOptions: any = async (q, _, additional) => {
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
      [field]: e
    }))
  }

  useEffect(() => {
    
    const outlet = currentUser?.detail_data?.outlet

    if(outlet?.outlet_id){
      const updatedItems = [{label: outlet.outlet_name, value: outlet.outlet_id}];
      filterValue.outlet_id_array = updatedItems
      filterValue.set_outlet = (updatedItems ?? []).length > 0
      setFilterValue({ ...filterValue, outlet_id_array: filterValue.outlet_id_array, set_outlet: filterValue.set_outlet })
    }
    
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])

  return (
    <>
      <div className='d-flex'>
        <div>
          {filterValue?.brand_id_array?.map((brand_id, index) => {
            return <span className="badge badge-pill badge-light me-5 mb-3">
              Brand : {brand_id.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.brand_id_array?.slice(0, index).concat(filterValue?.brand_id_array.slice(index + 1));
                  filterValue.brand_id_array = updatedItems
                  filterValue.set_brand = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, brand_id_array: filterValue.brand_id_array, set_brand: filterValue.set_brand })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.sub_brand_id_array?.map((sub_brand, index) => {
            return <span className="badge badge-pill badge-light me-5 mb-3">
              Sub Brand : {sub_brand.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.sub_brand_id_array?.slice(0, index).concat(filterValue?.sub_brand_id_array.slice(index + 1));
                  filterValue.sub_brand_id_array = updatedItems
                  filterValue.set_sub_brand = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, sub_brand_id_array: filterValue.sub_brand_id_array, set_sub_brand: filterValue.set_sub_brand })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.outlet_area_array?.map((area, index) => {
            return <span className="badge badge-pill badge-light me-5 mb-3">
              Area : {area.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.outlet_area_array?.slice(0, index).concat(filterValue?.outlet_area_array.slice(index + 1));
                  filterValue.outlet_area_array = updatedItems
                  filterValue.set_outlet_area = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, outlet_area_array: filterValue.outlet_area_array, set_outlet_area: filterValue.set_outlet_area })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.region_id_array?.map((region, index) => {
            return <span className="badge badge-pill badge-light me-5 mb-3">
              Region : {region.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.region_id_array?.slice(0, index).concat(filterValue?.region_id_array.slice(index + 1));
                  filterValue.region_id_array = updatedItems
                  filterValue.set_region = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, region_id_array: filterValue.region_id_array, set_region: filterValue.set_region })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.city_id_array?.map((city, index) => {
            return <span className="badge badge-pill badge-light me-5 mb-3">
              City : {city.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.city_id_array?.slice(0, index).concat(filterValue?.city_id_array.slice(index + 1));
                  filterValue.city_id_array = updatedItems
                  filterValue.set_city = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, city_id_array: filterValue.city_id_array, set_city: filterValue.set_city })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.outlet_id_array?.map((outlet, index) => {
            return <span className="badge badge-pill badge-light me-5 mb-3">
              Outlet : {outlet.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.outlet_id_array?.slice(0, index).concat(filterValue?.outlet_id_array.slice(index + 1));
                  filterValue.outlet_id_array = updatedItems
                  filterValue.set_outlet = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, outlet_id_array: filterValue.outlet_id_array, set_outlet: filterValue.set_outlet })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })} 
          {state.start && <span className="badge badge-pill badge-light me-5 mb-3">
              Date : {moment(state.start).format('DD MMMM yyyy')} - {moment(state.end).format('DD MMMM yyyy')}
              <div
                className='cursor-pointer'
                onClick={() => {
                  // const updatedItems = filterValue?.outlet_id?.slice(0, index).concat(filterValue?.outlet_id.slice(index + 1));
                  // filterValue.outlet_id = updatedItems
                  // filterValue.set_outlet_id = (updatedItems ?? []).length > 0
                  // setFilterValue({ ...filterValue, outlet_id: filterValue.outlet_id, set_outlet_id: filterValue.set_outlet_id })
                  // filterData()
                }}>
                {/* <span className="ki-solid ki-cross fs-2x" /> */}
              </div>
            </span>}
        </div>
        {((filterValue.brand_id_array! ?? []).length > 0 ||
          (filterValue.sub_brand_id_array! ?? []).length > 0 ||
          (filterValue.outlet_area_array! ?? []).length > 0 ||
          (filterValue.region_id_array! ?? []).length > 0 ||
          (filterValue.city_id_array! ?? []).length > 0 ||
          (filterValue.outlet_id_array! ?? []).length > 0) &&
          <div
            className='col-auto me-5 d-flex align-items-center h6 text-muted cursor-pointer'
            onClick={() => resetData()}>
            <u>Clear All</u>
          </div>
        }
        {/* begin::Filter Button */}
        <div className='col-auto d-flex align-items-center'>
          <button
          // disabled={isLoading}
          type='button'
          className='btn btn-light-primary'
          data-bs-toggle="modal"
          data-bs-target="#kt_modal_1"
          >
          <KTIcon iconName='filter' className='fs-2' />
          Filter
          </button>
        </div>
        {/* end::Filter Button */}
        {/* begin::SubMenu */}
        <div className="modal fade" tabIndex={-1} id="kt_modal_1">
          <div className="modal-dialog min-w-800px">
            <div className="modal-content">
              <div className="modal-header">
                <div className='col-12 d-flex justify-content-end'>
                  <div
                    className="btn btn-icon btn-sm btn-active-light-primary ms-4"
                    data-bs-dismiss="modal"
                    id='closeModal'
                    ref={closeModalRef}
                    aria-label="Close"
                  >
                    <KTSVG
                      path="/media/icons/duotune/arrows/arr061.svg"
                      className="svg-icon svg-icon-2x"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-body">
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className="modal-title">Brand</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadBrandOptions}
                      value={filterValue.brand_id_array}
                      onChange={handleChangeFilter("brand_id_array")}
                      placeholder='All Brand'
                      isMulti
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className="modal-title">Sub-Brand</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadSubBrandOptions}
                      value={filterValue.sub_brand_id_array}
                      onChange={handleChangeFilter("sub_brand_id_array")}
                      placeholder='All Sub Brand'
                      isMulti
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className="modal-title">Area</h5>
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
                            className={clsx(props.className, 'form-select form-select-solid py-1 px-1 border-0 bg-white')}
                          />
                        ),
                        Placeholder: (props) => (
                          <components.Placeholder {...props} className={clsx(props.className)} />
                        ),
                        SelectContainer: (props) => (
                          <components.SelectContainer {...props} className={clsx(props.className, 'border border-gray-300 rounded')} />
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
                    <h5 className="modal-title">Region</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadRegionOptions}
                      value={filterValue.region_id_array}
                      onChange={handleChangeFilter("region_id_array")}
                      placeholder='All Region'
                      isMulti
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className="modal-title">City</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadCityOptions}
                      value={filterValue.city_id_array}
                      onChange={handleChangeFilter("city_id_array")}
                      placeholder='All City'
                      isMulti
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center mb-2'>
                  <div className='col-2'>
                    <h5 className="modal-title">Outlet</h5>
                  </div>
                  <div className='col-10'>
                    <DropdownSelectAsyncPaginate
                      key={'outlets'}
                      loadOptions={loadOutletOptions}
                      value={filterValue.outlet_id_array}
                      onChange={handleChangeFilter("outlet_id_array")}
                      placeholder='Select Outlets'
                      isMulti
                    />
                  </div>
                </div>
                <div className='d-flex align-items-center'>
                  <div className='col-2'>
                    <h5 className="modal-title">Date</h5>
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
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  data-bs-dismiss="modal"
                  onClick={() => resetData()}
                >
                  Cancel
                </button>
                <button type="button" className="btn btn-info" onClick={() => filterData()}>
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
