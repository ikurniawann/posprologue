import { DATE_FORMAT } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { useAuth } from '@/app/modules/auth'
import { DropdownOutlet } from '@/app/modules/purchase-order/purchase-order-add/components/DropdownOutlet'
import clsx from 'clsx'
import moment, { Moment } from 'moment'
import { useEffect, useMemo, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { initialFilterReportTopProduct } from '../../../core/_model'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { ReportTopProductListExport } from './ReportTopProductListExport'

const statuses = ['Awaiting Payment', 'Completed', 'Canceled']
const orderStatus = ['Total Qty', 'Total Product']
const modifiers = ['With Modifier', 'Without Modifier']

const ReportTopProductListToolbar = () => {
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()

  const [startDate, setStartDate] = useState<Moment | null>(moment())
  const [endDate, setEndDate] = useState<Moment | null>(moment())
  const [currentOutlet, setCurrentOutlet] = useState<any>(null)
  const [status, setStatus] = useState<any>({label: 'Completed', value: 'Completed'})
  const [orders, setOrders] = useState<any>({label: 'Total Qty', value: 'total_qty'})
  const [modifierFilter, setModifierFilter] = useState<any>({
    label: 'With Modifier',
    value: 'With Modifier',
  })
  const [[labelStart, labelEnd], setLabelDate] = useState<Array<Moment>>([moment(), moment()])

  const [filterValue, setFilterValue] = useState<typeof initialFilterReportTopProduct>(
    initialFilterReportTopProduct
  )

  const outlet = useMemo(() => {
    return currentUser?.detail_data?.outlet
  }, [currentUser])

  const handleOutletChange = (newValue) => {
    setCurrentOutlet(newValue)
    setFilterValue({
      ...filterValue,
      outlet_id: newValue?.value,
    })
  }

  const handleStatusChange = (newValue) => {
    setStatus(newValue)
    setFilterValue({
      ...filterValue,
      status_transaction: newValue?.value ? [newValue?.value] : [],
      set_status_transaction: Boolean(newValue?.value),
    })
  }

  const handleModifierChange = (newValue) => {
    setModifierFilter(newValue)
    setFilterValue({
      ...filterValue,
      with_modifier: newValue?.value.toLowerCase() === 'with modifier' ? true : false,
    })
  }

  const handleOrderChange = (newValue) => {
    setOrders(newValue)
    setFilterValue({
      ...filterValue,
      order: newValue?.value ? newValue?.value : null,
    })
  }

  const handleSearch = () => {
    setLabelDate([startDate || moment(), endDate || moment()])
    updateState({
      ...filterValue,
      outlet_id: currentOutlet?.value || outlet?.guid,
    })
  }

  useEffect(() => {
    if (Boolean(outlet) && !currentOutlet) {
      setCurrentOutlet({label: outlet?.name, value: outlet?.guid})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outlet])

  return (
    <>
      <div className='row col-12 pt-6 px-4'>
        <div className='col-lg-6 col-12 d-flex gap-4'>
          <DateRangePicker
            initialSettings={{
              startDate: startDate ? startDate.format('MM/DD/yyyy') : moment().format('MM/DD/yyyy'),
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
              setFilterValue({
                ...filterValue,
                set_date: Boolean(start) && Boolean(end),
                date_from: start?.format(DATE_FORMAT.ONLY_DATE),
                date_to: end?.format(DATE_FORMAT.ONLY_DATE),
              })
            }}
          >
            <div className={clsx('position-relative w-100')}>
              <span className='form-control w-100'>{`${startDate?.format(
                'DD/MM/yyyy'
              )} - ${endDate?.format('DD/MM/yyyy')}`}</span>
              <input
                type='text'
                className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                readOnly={true}
              />
              <i className='bi bi-calendar fs-3 position-absolute me-5 end-0' style={{top: 12}}></i>
            </div>
          </DateRangePicker>
        </div>
        <div className='col-lg-5 col-12'>
          <DropdownOutlet
            currentValue={currentOutlet}
            onValueChange={handleOutletChange}
            isClearable={false}
          />
        </div>
        <div className='col-lg-1 col-12'>
          <button className='btn btn-primary' type='button' onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
      <div className='row col-12 pt-6 px-4'>
        <div className='col-lg-4 col-12'>
          <DropdownSelect
            value={status}
            options={statuses.map((status) => ({label: status, value: status}))}
            onChange={handleStatusChange}
          />
        </div>
        <div className='col-lg-4 col-12'>
          <DropdownSelect
            value={modifierFilter}
            options={modifiers.map((value) => ({label: value, value: value}))}
            onChange={handleModifierChange}
          />
        </div>
        <div className='col-lg-3 col-12'>
          <DropdownSelect
            value={orders}
            options={orderStatus.map((status) => ({
              label: status,
              value: status.replaceAll(' ', '_').toLowerCase(),
            }))}
            onChange={handleOrderChange}
          />
        </div>
        <div className='col-lg-1 col-12'>
        <ReportTopProductListExport filter={filterValue!} />
        </div>
      </div>
      <div className='row pt-6 px-4'>
        <span className='fw-bold fs-4'>
          Periode: {labelStart?.format(DATE_FORMAT.HUMAN_DATE)} -{' '}
          {labelEnd?.format(DATE_FORMAT.HUMAN_DATE)}
        </span>
      </div>
    </>
  )
}

export { ReportTopProductListToolbar }