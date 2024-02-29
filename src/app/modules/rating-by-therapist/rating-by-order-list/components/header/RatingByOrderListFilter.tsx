import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {FilterDropdownOutlet} from '@/app/modules/purchase-order/purchase-order-list/components/header/FilterDropdownOutlet'
import {FilterDropdownArea} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/FilterDropdownArea'
import {FilterDropdownBrand} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/FilterDropdownBrand'
import {FilterDropdownCity} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/FilterDropdownCity'
import {FilterDropdownEmployee} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/FilterDropdownEmployee'
import {FilterDropdownProvince} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/FilterDropdownProvince'
import {FilterDropdownSubBrand} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/FilterDropdownSubBrand'
import clsx from 'clsx'
import moment, {Moment} from 'moment'
import {useEffect, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {initialFilterRatingByTherapist} from '../../../core/_models'

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const optionsRating = [
  {value: 1, label: 1},
  {value: 2, label: 2},
  {value: 3, label: 3},
  {value: 4, label: 4},
  {value: 5, label: 5},
]

const RatingByOrderListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterRatingByTherapist.filter)
  const [brand, setBrand] = useState<any>()
  const [subBrand, setSubBrand] = useState<any>()
  const [area, setArea] = useState<any>()
  const [city, setCity] = useState<any>()
  const [province, setProvince] = useState<any>(null)
  const [startDate, setStartDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDate, setEndDate] = useState<Moment | null>(moment().endOf('month'))
  const [outlet, setOutlet] = useState<any>()
  const [employee, setEmployee] = useState<any>()
  const [rating, setRating] = useState<any>()
  const {isLoading} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterRatingByTherapist.filter)
    setBrand(null)
    setSubBrand(null)
    setArea(null)
    setCity(null)
    setProvince(null)
    setStartDate(moment())
    setEndDate(moment())
    setOutlet(null)
    setEmployee(null)
    setRating(null)
    updateState({filter: initialFilterRatingByTherapist.filter, page: 1})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setStartDate(start)
    setEndDate(end)
    setFilterValue({
      ...filterValue,
      set_date: Boolean(start && end),
      start_date_value: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      end_date_value: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    })
  }

  return (
    <>
      <button
        disabled={isLoading}
        type='button'
        className='btn btn-light-primary me-3'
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
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Brand:</label>
                  <FilterDropdownBrand
                    currentValue={brand}
                    onValueChange={(newValue) => {
                      setBrand(newValue)
                      setFilterValue({
                        ...filterValue,
                        set_brand: Boolean(newValue),
                        brand_value: newValue?.value,
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Sub Brand:</label>
                  <FilterDropdownSubBrand
                    currentValue={subBrand}
                    onValueChange={(newValue) => {
                      setSubBrand(newValue)
                      setFilterValue({
                        ...filterValue,
                        set_sub_brand: Boolean(newValue),
                        sub_brand_value: newValue?.value,
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Area:</label>
                  <FilterDropdownArea
                    options={optionsArea}
                    onChange={(newValue: any) => {
                      setArea(newValue)
                      setFilterValue({
                        ...filterValue,
                        set_area: Boolean(newValue),
                        area_value: newValue?.value,
                      })
                    }}
                    value={area}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Province:</label>
                  <FilterDropdownProvince
                    currentValue={province}
                    onValueChange={(newValue) => {
                      setProvince(newValue)
                      setFilterValue({
                        ...filterValue,
                        region_value: newValue?.value,
                        set_region: Boolean(newValue),
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>City:</label>
                  <FilterDropdownCity
                    currentValue={city}
                    province={province}
                    onValueChange={(newValue) => {
                      setCity(newValue)
                      setFilterValue({
                        ...filterValue,
                        set_city: Boolean(newValue),
                        city_value: newValue?.value,
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Date:</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <DateRangePicker
                      initialSettings={{
                        startDate: startDate
                          ? startDate.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        endDate: endDate
                          ? endDate.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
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
                      <div className={clsx('position-relative w-100')}>
                        <span className='form-control form-control-solid w-100'>{`${startDate?.format(
                          'DD/MM/yyyy'
                        )} - ${endDate?.format('DD/MM/yyyy')}`}</span>
                        <input
                          type='text'
                          className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={true}
                        />
                        <i
                          className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                          style={{top: 12}}
                        ></i>
                      </div>
                    </DateRangePicker>
                  </div>
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  <FilterDropdownOutlet
                    currentValue={outlet}
                    onValueChange={(newValue) => {
                      setOutlet(newValue)
                      setFilterValue({
                        ...filterValue,
                        outlet_guid_value: [newValue?.value],
                        set_outlet_guid: Boolean(newValue),
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Employee:</label>
                  <FilterDropdownEmployee
                    currentValue={employee}
                    onValueChange={(newValue: any) => {
                      setEmployee(newValue)
                      setFilterValue({
                        ...filterValue,
                        employee_name_value: newValue?.label,
                        set_employee_name: Boolean(newValue),
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-4'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Rating:</label>
                  <FilterDropdownArea
                    options={optionsRating}
                    value={rating}
                    onChange={(newValue: any) => {
                      setRating(newValue)
                      // setFilterValue({
                      //   ...filterValue,
                      //   rating_value: newValue?.value,
                      //   set_rating: Boolean(newValue),
                      // })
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
              data-kt-user-table-filter='reset'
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

export {RatingByOrderListFilter}
