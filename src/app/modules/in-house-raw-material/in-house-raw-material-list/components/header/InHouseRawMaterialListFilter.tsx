import {MenuComponent} from '@/_metronic/assets/ts/components'
import {DATE_FORMAT, KTIcon} from '@/_metronic/helpers'
import {useEffect, useState} from 'react'
// import {useQueryRequest} from '../../../core/QueryRequestProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {initialFilter} from '../../../core/_models'
import moment, {Moment} from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'
import {priorities, statuses} from '../../../core/_dummy'
import {useInHouseRawMaterialRequest} from '../../../core/_store'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

export const inHouseStatuses = ['draft', 'finished']

const InHouseRawMaterialListFilter = () => {
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [startDate, setStartDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDate, setEndDate] = useState<Moment | null>(moment().endOf('d'))
  const [startDueDate, setStartDueDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDueDate, setEndDueDate] = useState<Moment | null>(moment().endOf('d'))

  const {state, updateState} = useInHouseRawMaterialRequest()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState(initialFilter)
  }

  const filterData = () => {
    updateState({
      ...state,
      filter: {
        ...filterValue,
        // outlet_id: (filterValue?.outlet_id as any)?.value || '',
        // set_outlet_id: Boolean((filterValue?.outlet_id as any)?.value),
        status_production: (filterValue?.status_production as any)?.value || 'draft',
        set_status_production: Boolean((filterValue?.status_production as any)?.value),
        status_priority: (filterValue?.status_priority as any)?.value || 'medium',
        set_status_priority: Boolean((filterValue?.status_priority as any)?.value),
      },
      page: 1,
    })
  }

  const loadOutlet: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterOutlet = {
        ...initialFilterOutlet,
        filter: {
          ...initialFilterOutlet.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
          // job_level: 'Job 1',
          // job_level: item?.level?.guid,
        })) || []

      return {options, hasMore: page < (data?.response?.total_page || 0)}
    } catch (error) {
      console.error(error)
      return []
    }
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary me-3'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-650px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5 row' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              {/* <div className='mb-10 col-12 col-lg-6'>
                <label className='form-label fs-6 fw-bold'>Outlet:</label>
                <DropdownSelectAsyncPaginate
                  placeholder='Select Outlet'
                  // isDisabled={isReadOnly}
                  loadOptions={loadOutlet}
                  value={filterValue?.outlet_id}
                  onChange={(newValue: any) =>
                    setFilterValue({
                      ...filterValue,
                      outlet_id: newValue,
                      set_outlet_id: Boolean(newValue?.value),
                    })
                  }
                />
              </div> */}

              <div className='mb-10 col-12 col-lg-6'>
                <label className='form-label fs-6 fw-bold'>PO Number:</label>
                <input
                  type='text'
                  className='form-control form-control-solid'
                  placeholder='PO Number'
                  value={filterValue?.po_in_house_number}
                  onChange={(e) =>
                    setFilterValue({
                      ...filterValue,
                      po_in_house_number: e.target.value,
                      set_po_in_house_number: Boolean(e.target.value),
                    })
                  }
                  // value={filterValue.prod}
                />
              </div>

              <div className='mb-10 col-12 col-lg-6'>
                <label className='form-label fs-6 fw-bold'>Remarks:</label>
                <textarea
                  // type='text'
                  className='form-control form-control-solid'
                  placeholder='Remarks'
                  value={filterValue?.remarks}
                  onChange={(e) =>
                    setFilterValue({
                      ...filterValue,
                      remarks: e.target.value,
                      set_remarks: Boolean(e.target.value),
                    })
                  }
                />
              </div>

              <div className='col-12 mb-10'>
                <label className='form-label fs-6 fw-bold'>Start Date:</label>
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
                    onCallback={(start: moment.Moment, end: moment.Moment) => {
                      setStartDate(start)
                      setEndDate(end)
                      setFilterValue({
                        ...filterValue,
                        set_start_date: Boolean(start) && Boolean(end),
                        start_date_from: start?.format(DATE_FORMAT.DATE_TIME),
                        start_date_to: end?.format(DATE_FORMAT.DATE_TIME),
                      })
                    }}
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

              <div className='col-12 mb-10'>
                <label className='form-label fs-6 fw-bold'>Due Date:</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <DateRangePicker
                    initialSettings={{
                      startDate: startDueDate
                        ? startDueDate.format('MM/DD/yyyy')
                        : moment().format('MM/DD/yyyy'),
                      endDate: endDueDate
                        ? endDueDate.format('MM/DD/yyyy')
                        : moment().format('MM/DD/yyyy'),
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
                    onCallback={(start: moment.Moment, end: moment.Moment) => {
                      setStartDueDate(start)
                      setEndDueDate(end)
                      setFilterValue({
                        ...filterValue,
                        set_due_date: Boolean(start) && Boolean(end),
                        due_date_from: start?.format(DATE_FORMAT.DATE_TIME),
                        due_date_to: end?.format(DATE_FORMAT.DATE_TIME),
                      })
                    }}
                  >
                    <div className={clsx('position-relative w-100')}>
                      <span className='form-control form-control-solid w-100'>{`${startDueDate?.format(
                        'DD/MM/yyyy'
                      )} - ${endDueDate?.format('DD/MM/yyyy')}`}</span>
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

              <div className='mb-10 col-12 col-lg-6'>
                <label className='form-label fs-6 fw-bold'>Status:</label>
                <DropdownSelect
                  placeholder='Select Status'
                  options={inHouseStatuses.map((x) => ({label: x, value: x.toLowerCase()}))}
                  value={
                    filterValue?.status_po
                      ? {label: filterValue?.status_po, value: filterValue?.status_po}
                      : null
                  }
                  onChange={(newValue) =>
                    setFilterValue({
                      ...filterValue,
                      status_po: newValue?.value,
                      set_status_po: Boolean(newValue?.value),
                    })
                  }
                />
              </div>
            </div>
          </PropagateWrapper>

          {/* begin::Actions */}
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

export {InHouseRawMaterialListFilter}
