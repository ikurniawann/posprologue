import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useRef, useState } from 'react'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { KTIcon } from '../../../../../../_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { FilterDropdownOutlet } from '@/app/modules/purchase-order/purchase-order-list/components/header/FilterDropdownOutlet'
import { initialFilter } from '../../../core/_models'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import DateRangePicker from 'react-bootstrap-daterangepicker'

const optionsStatusInvoice = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'partial', label: 'Partial' },
  { value: 'payment completed', label: 'Payment Completed' },
  { value: 'deleted', label: 'Deleted' },
]

const ChartOfAccountListFilter = () => {

  const { updateState } = useQueryRequest()

  const startDateRef = useRef<any>()
  const endDateRef = useRef<any>()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [outlet, setOutlet] = useState<any>(null)
  const [startDateRequest, setStartDateRequest] = useState<moment.Moment>(moment().startOf('month'))
  const [endDateRequest, setEndDateRequest] = useState<moment.Moment>(moment().endOf('month'))

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setOutlet(null)
    updateState({
      filter: {
        ...initialFilter.filter,
      },
      page: 1,
      ...updateState,
    })
  }

  const filterData = () => {
    updateState({
      filter: {
        ...filterValue,
        // set_invoice_date_range: Boolean(filterValue?.invoice_date_range_from!) && Boolean(filterValue?.invoice_date_range_to!)
      },
      page: 1,
      ...updateState,
    })
  }

  const handleCallbackTransaction = (start: moment.Moment, end: moment.Moment) => {
    setStartDateRequest(start)
    setEndDateRequest(end)
    setFilterValue({
      ...filterValue,
      set_transaction_start_date_range: Boolean(start),
      transaction_start_date_from: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      transaction_start_date_to: end.local().format('yyyy-MM-DD[T]23:59:59.999999999')+'Z',
    })
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
        data-kt-menu-static='true'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              {/* begin::Input group */}
              <div className='mb-10'>
                <label className='form-label fs-6 fw-bold'>Status:</label>
                <DropdownSelect
                  options={optionsStatusInvoice}
                  placeholder='Select Status Invoice'
                  value={filterValue?.status ? { label: filterValue?.status?.charAt(0)?.toUpperCase() + filterValue?.status?.slice(1), value: filterValue.status } : null}
                  onChange={(e: any) => setFilterValue({ ...filterValue, status: e?.value, set_status: Boolean(e?.value) })}
                  isClearable
                />
              </div>
              {/* end::Input group */}
              {/* begin::Input group */}
              <div className='mb-10'>
                <label className='form-label fs-6 fw-bold'>By Outlet:</label>
                <FilterDropdownOutlet
                  currentValue={outlet}
                  onValueChange={(newValue) => {
                    setOutlet(newValue)
                    setFilterValue({
                      ...filterValue,
                      outlet_id: newValue?.value ?? '',
                      set_outlet_id: Boolean(newValue),
                    })
                  }}
                />
              </div>
              {/* end::Input group */}
              <div className='mb-10'>
                <label className='form-label fs-6 fw-bold'>Transaction Date:</label>
                <div className='d-flex align-items-center position-relative w-100'>
                <DateRangePicker
                      initialSettings={{
                        startDate: startDateRequest
                          ? startDateRequest.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        endDate: endDateRequest
                          ? endDateRequest.format('MM/DD/yyyy')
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
                      onCallback={handleCallbackTransaction}
                    >
                      <div className={clsx('position-relative w-100')}>
                        <span className='form-control form-control-solid w-100'>{`${startDateRequest.format(
                          'DD/MM/yyyy'
                        )} - ${endDateRequest.format('DD/MM/yyyy')}`}</span>
                        <input
                          type='text'
                          className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                          style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                          readOnly={true}
                        />
                        <i
                          className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                          style={{ top: 12 }}
                        ></i>
                      </div>
                    </DateRangePicker>
                </div>
              </div>
            </div>
          </PropagateWrapper>
          {/* end::Input group */}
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

export { ChartOfAccountListFilter }
