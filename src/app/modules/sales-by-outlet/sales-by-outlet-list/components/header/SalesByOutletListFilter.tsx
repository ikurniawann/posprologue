import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, KTSVG} from '@/_metronic/helpers'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {initialFilterCity} from '@/app/core/commons/city/_models'
import {getCity} from '@/app/core/commons/city/_requests'
import {initialFilterProvince} from '@/app/core/commons/province/_models'
import {getProvince} from '@/app/core/commons/province/_requests'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import clsx from 'clsx'
import moment from 'moment'
import {useEffect, useRef, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import Select, {components} from 'react-select'
import {initialFilterSalesByOutlet} from '../../../core/_models'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {getReportByOutlets} from '../../../core/_requests'
import {API_MESSAGE, RESP} from '@/_metronic/helpers/network/network-consts'
import {utils, writeFile} from 'xlsx'
import {capitalizeFirst} from '@/app/utils'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const SalesByOutletListFilter = () => {
  const closeModalRef = useRef<HTMLDivElement>(null)
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterSalesByOutlet)
  const [state, setState] = useState<DatePickerProps>({
    start: moment().startOf('M'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
    setFilterValue((prevState) => ({
      ...prevState,
      date_from: start.format(moment.HTML5_FMT.DATE),
      date_to: end.format(moment.HTML5_FMT.DATE),
    }))
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterSalesByOutlet)
    updateState(initialFilterSalesByOutlet)
  }

  const filterData = () => {
    updateState({
      ...filterValue,
      brand_id: filterValue.brand_id?.map((item) => item.value),
      sub_brand_id: filterValue.sub_brand_id?.map((item) => item.value),
      area: filterValue.area?.map((item: any) => item.value),
      region_id: filterValue.region_id?.map((item) => item.value),
      city_id: filterValue.city_id?.map((item) => item.value),
    })

    if (closeModalRef.current) {
      closeModalRef.current.click()
    }
  }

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

  const handleChangeFilter = (field: string) => (e: any) => {
    setFilterValue((prevState) => ({
      ...prevState,
      [`set_${field}`]: e.length > 0 ? true : false,
      [field]: e,
    }))
  }

  function fitToColumn(arrayOfArray: any) {
    // get maximum character of each column
    return arrayOfArray[0].map((a, i) => ({
      wch: Math.max(...arrayOfArray.map((a2) => (a2[i] ? a2[i].toString().length : 0))),
    }))
  }

  const handleExport = async () => {
    try {
      const response: any = await getReportByOutlets({
        ...filterValue,
        is_all_data: true,
      })

      if (response?.response?.code === RESP.SUCCESS) {
        const jsonData = response?.response?.data || []
        if (jsonData?.length > 0) {
          const mappedData = jsonData?.map((data) => {
            return {
              outlet_name: data.outlet_name,
              area: data.area,
              region: data.region,
              city: data.city,
              total_transaction: data.total_transaction,
              total_quantity: data.total_quantity,
              target_treatment: data.target_treatment,
              gross_revenue: data.gross_revenue,
              cogs: data.cogs,
              gross_profit: data.gross_profit,
              total_product_discount: data.total_product_discount,
              subtotal: data.subtotal,
              tax: data.tax,
              service_charge: data.service_charge,
              discount_transaction: data.discount_transaction,
              revenue_exclude_tax_services: data.revenue_exclude_tax_services,
              rounding: data.rounding,
              grandtotal: data.grandtotal,
              target_revenue: data.target_revenue,
              revenue_share_to_outlet: data.revenue_share_to_outlet,
              revenue_share_to_hotel: data.revenue_share_to_hotel,
              service_share_to_outlet: data.service_share_to_outlet,
              service_share_to_hotel: data.service_share_to_hotel,
            }
          })
          const populateSheet = mappedData.map((data) => {
            const keys = Object.keys(data)
            return keys.map((key) => data[key])
          })
          const keys = Object.keys(mappedData?.[0]).map((key) => {
            const splitted = key.split('_')
            return splitted.map((s) => capitalizeFirst(s)).join(' ')
          })
          const aoaFormat = [[...keys], ...populateSheet]
          const wsAos = utils.aoa_to_sheet(aoaFormat)
          wsAos['!cols'] = fitToColumn(aoaFormat)
          const wb = utils.book_new()
          utils.book_append_sheet(wb, wsAos)
          writeFile(
            wb,
            `SALES BY OUTLET - [${filterValue.date_from} - ${
              filterValue.date_to
            }] - ${moment().valueOf()}.xlsx`
          )
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
      <div className='d-flex'>
        <div className='d-flex flex-row align-items-center'>
          {filterValue?.brand_id?.map((brand_id, index) => {
            return (
              <span className='badge badge-pill badge-light me-5'>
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
              <span className='badge badge-pill badge-light me-5'>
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
          {filterValue?.area?.map((area: any, index) => {
            return (
              <span className='badge badge-pill badge-light me-5'>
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
              <span className='badge badge-pill badge-light me-5'>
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
              <span className='badge badge-pill badge-light me-5'>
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
          {state.start && (
            <span className='badge badge-pill badge-light me-5'>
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
        {((filterValue.brand_id! ?? []).length > 0 ||
          (filterValue.sub_brand_id! ?? []).length > 0 ||
          (filterValue.area! ?? []).length > 0 ||
          (filterValue.region_id! ?? []).length > 0 ||
          (filterValue.city_id! ?? []).length > 0) && (
          <div
            className='col-auto me-5 d-flex align-items-center h6 text-muted cursor-pointer'
            onClick={() => resetData()}
          >
            <u>Clear All</u>
          </div>
        )}
        <div className='col-auto'>
          <button type='button' className='btn btn-secondary me-3 mt-1 fs-6' onClick={handleExport}>
            {/* <KTIcon iconName='filter' className='fs-2' /> */}
            Export
          </button>
        </div>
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
                      options={optionsArea as any}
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

export {SalesByOutletListFilter}
