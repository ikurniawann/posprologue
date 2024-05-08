import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {useEffect, useState} from 'react'
// import {useQueryRequest} from '../../../core/QueryRequestProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {initialFilter} from '../../../core/_models'
import moment, {Moment} from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'

const statuses = ['Draft', 'Waiting for Approval', 'In Process', 'Partial', 'Finished']
const priorities = ['Low', 'Medium', 'High', 'Very High']

const ProductionRawMaterialInHouseProcessListFilter = () => {
  // const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  // const {isLoading} = useQueryResponse()
  const [startDate, setStartDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDate, setEndDate] = useState<Moment | null>(moment().endOf('month'))

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    // setFilterValue(initialFilter.filter)
    // updateState({filter: initialFilter.filter, page: 1})
  }

  const filterData = () => {
    // updateState({
    //   filter: filterValue,
    //   page: 1,
    //   ...updateState,
    // })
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
          <div className='mb-10 col-12 col-lg-6'>
            <label className='form-label fs-6 fw-bold'>Outlet:</label>
            <DropdownSelect placeholder='Select Outlet' />
          </div>

          <div className='mb-10 col-12 col-lg-6'>
            <label className='form-label fs-6 fw-bold'>Supplier:</label>
            <DropdownSelect placeholder='Select Supplier' />
          </div>

          <div className='mb-10 col-12 col-lg-6'>
            <label className='form-label fs-6 fw-bold'>Process Number:</label>
            <input
              type='text'
              className='form-control form-control-solid'
              placeholder='ID Process'
            />
          </div>

          <div className='mb-10 col-12 col-lg-6'>
            <label className='form-label fs-6 fw-bold'>Production Number:</label>
            <input
              type='text'
              className='form-control form-control-solid'
              placeholder='ID Process'
            />
          </div>

          <div className='col-12 col-lg-6 mb-10'>
            <label className='form-label fs-6 fw-bold'>Process Date:</label>
            <div className='d-flex align-items-center position-relative w-100'>
              <DateRangePicker
                initialSettings={{
                  startDate: startDate
                    ? startDate.format('MM/DD/yyyy')
                    : moment().format('MM/DD/yyyy'),
                  endDate: endDate ? endDate.format('MM/DD/yyyy') : moment().format('MM/DD/yyyy'),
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

          <div className='col-12 col-lg-6 mb-10'>
            <label className='form-label fs-6 fw-bold'>Process Due Date:</label>
            <div className='d-flex align-items-center position-relative w-100'>
              <DateRangePicker
                initialSettings={{
                  startDate: startDate
                    ? startDate.format('MM/DD/yyyy')
                    : moment().format('MM/DD/yyyy'),
                  endDate: endDate ? endDate.format('MM/DD/yyyy') : moment().format('MM/DD/yyyy'),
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

          <div className='mb-10 col-12'>
            <label className='form-label fs-6 fw-bold'>Remarks:</label>
            <textarea
              // type='text'
              className='form-control form-control-solid'
              placeholder='ID Process'
            />
          </div>

          <div className='mb-10 col-12 col-lg-6'>
            <label className='form-label fs-6 fw-bold'>Status:</label>
            <DropdownSelect
              placeholder='Select Status'
              options={statuses.map((x) => ({label: x, value: x}))}
            />
          </div>

          <div className='mb-10 col-12 col-lg-6'>
            <label className='form-label fs-6 fw-bold'>Priority:</label>
            <DropdownSelect
              placeholder='Select Priority'
              options={priorities.map((x) => ({label: x, value: x}))}
            />
          </div>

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

export {ProductionRawMaterialInHouseProcessListFilter}
