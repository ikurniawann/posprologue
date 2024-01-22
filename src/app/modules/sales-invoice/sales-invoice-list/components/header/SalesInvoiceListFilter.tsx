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

const optionsStatusInvoice = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'partial', label: 'Partial' },
  { value: 'payment completed', label: 'Payment Completed' },
  { value: 'deleted', label: 'Deleted' },
]

const ChartOfAccountListFilter = () => {

  const {updateState} = useQueryRequest()
  
  const startDateRef = useRef<any>()
  const endDateRef = useRef<any>()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [outlet, setOutlet] = useState<any>(null)
  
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

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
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
                        outlet_id: newValue?.value,
                        set_outlet_id: Boolean(newValue),
                      })
                    }}
                  />
              </div>
              {/* end::Input group */}
              {/* begin::Input group */}
              <div className='mb-10'>
                <label className='form-label fs-6 fw-bold'>Start Date:</label>
                <SingleDatePicker
                    pickerRef={startDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(start_date) => {
                      setFilterValue({...filterValue, transaction_end_date_to: moment(start_date).format('yyyy-MM-DD')})
                    }}
                    placeholder='Select start date'
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10')}
                          style={{zIndex: 1}}
                        >
                          {filterValue?.transaction_start_date_from
                            ? moment(filterValue?.transaction_start_date_from).format('DD MMMM yyyy')
                            : moment().format('DD MMMM yyyy')}
                        </span>
                        <input
                          type='text'
                          className='position-absolute form-control w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={true}
                        />
                      </div>
                    }
                  />
              </div>
              {/* end::Input group */}
              {/* begin::Input group */}
              <div className='mb-10'>
                <label className='form-label fs-6 fw-bold'>End Date:</label>
                <SingleDatePicker
                    pickerRef={endDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(end_date) => {
                      setFilterValue({...filterValue, transaction_end_date_to: moment(end_date).format('yyyy-MM-DD')})
                    }}
                    placeholder='Select end date'
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10')}
                          style={{zIndex: 1}}
                        >
                          {filterValue?.transaction_end_date_to
                            ? moment(filterValue?.transaction_end_date_to).format('DD MMMM yyyy')
                            : moment().format('DD MMMM yyyy')}
                        </span>
                        <input
                          type='text'
                          className='position-absolute form-control w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={true}
                        />
                      </div>
                    }
                  />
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
