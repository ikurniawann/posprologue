import {useEffect, useMemo, useState} from 'react'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {initialQueryState, KTIcon} from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {FilterDropdownCategory} from '@/app/modules/product-stock/product-stock-list/components/header/FilterDropdownCategory'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import {FilterDropdownEmployee} from './FilterDropdownEmployee'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {FilterDropdownSupplier} from './FilterDropdownSupplier'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import moment from 'moment'
import {FilterDropdownStatus} from './FilterDropdownStatus'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilterReceivePurchaseOrder} from '../../../core/_models'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'
import {useAuth} from '@/app/modules/auth'

const PurchaseOrderListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterReceivePurchaseOrder.filter)
  const [outlet, setOutlet] = useState<any>(undefined)
  const [supplier, setSupplier] = useState<any>(undefined)
  const [pic, setPic] = useState<any>(undefined)
  const [startDate, setStartDate] = useState<moment.Moment>(moment())
  const [endDate, setEndDate] = useState<moment.Moment>(moment())
  const [status, setStatus] = useState<any>(null)
  const {isLoading} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {currentUser} = useAuth()
  const userOutlet = currentUser?.detail_data?.outlet
  const hasOutlet = useMemo(() => {
    return Boolean(userOutlet?.outlet_id && userOutlet?.outlet_name)
  }, [currentUser, userOutlet])

  useEffect(() => {
    if (hasOutlet) {
      setOutlet({label: userOutlet?.outlet_name, value: userOutlet?.outlet_id})
      updateState({
        filter: {...filterValue, outlet_id: userOutlet?.outlet_id, set_outlet_id: true},
        page: 1,
        ...updateState,
      })
    }
  }, [hasOutlet])

  const resetData = () => {
    setFilterValue(initialFilterReceivePurchaseOrder.filter)
    if (!hasOutlet) {
      setOutlet(null)
    }
    setSupplier(null)
    setPic(null)
    setStartDate(moment())
    setEndDate(moment())
    setStatus(null)
    updateState({filter: initialFilterReceivePurchaseOrder.filter, 
      page: 1,})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setStartDate(start)
    setEndDate(end)
    setFilterValue({
      ...filterValue,
      set_receive_date: Boolean(start && end),
      start_receive_date: start.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      end_receive_date: end.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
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
        data-kt-menu-static='true'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-600px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Receive Number:</label>
                  <input
                    type='text'
                    id='po_number'
                    className='form-control form-control-solid'
                    placeholder='Receive Number'
                    value={filterValue?.receive_number}
                    onChange={(e) =>
                      setFilterValue({
                        ...filterValue,
                        receive_number: e.target.value,
                        set_receive_number: Boolean(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  <FilterDropdownOutlet
                    onValueChange={(newValue) => {
                      setOutlet(newValue)
                      setFilterValue({
                        ...filterValue,
                        outlet_id: newValue?.value,
                        set_outlet_id: Boolean(newValue?.value),
                      })
                    }}
                    currentValue={outlet}
                    isDisabled={hasOutlet}
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Supplier:</label>
                  <FilterDropdownSupplier
                    currentValue={supplier}
                    onValueChange={(newValue) => {
                      setSupplier(newValue)
                      setFilterValue({
                        ...filterValue,
                        supplier_id: newValue?.value,
                        set_supplier_id: Boolean(newValue?.value),
                      })
                    }}
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>PIC:</label>
                  <FilterDropdownEmployee
                    outlet={outlet}
                    onValueChange={(newValue) => {
                      setPic(newValue)
                      setFilterValue({
                        ...filterValue,
                        pic_id: newValue?.value,
                        set_pic_id: Boolean(newValue?.value),
                      })
                    }}
                    currentValue={pic}
                  />
                </div>
              </div>

              <div className='col-6'>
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
                        <span className='form-control form-control-solid w-100'>{`${startDate.format(
                          'DD/MM/yyyy'
                        )} - ${endDate.format('DD/MM/yyyy')}`}</span>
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

              {/* <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Status:</label>
                  <FilterDropdownStatus
                    currentValue={status}
                    onChange={(newValue) => {
                      setStatus(newValue)
                      setFilterValue({
                        ...filterValue,
                        status: newValue?.value,
                        set_po_status: Boolean(newValue?.value),
                      })
                    }}
                  />
                </div>
              </div> */}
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

export {PurchaseOrderListFilter}
