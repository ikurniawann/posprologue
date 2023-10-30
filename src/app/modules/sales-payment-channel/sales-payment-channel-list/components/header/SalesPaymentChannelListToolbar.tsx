import clsx from 'clsx'
import moment from 'moment'
import {useCallback, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {KTIcon} from '@/_metronic/helpers'
import {useSalesPaymentChannel} from '../../core/RequestProvider'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const SalesPaymentChannelListToolbar = () => {
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })
  const {setStart, setEnd} = useSalesPaymentChannel()
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    // setStart(start)
    // setEnd(end)
    setState({start, end})
  }

  const onLoadSales = useCallback(() => {
    setStart(start)
    setEnd(end)
  }, [state])

  const {start, end} = state
  const label =
    Boolean(start) && Boolean(end)
      ? start?.format('MMMM D, YYYY') + ' - ' + end?.format('MMMM D, YYYY')
      : 'Select date'

  return (
    <div className='d-flex justify-content-end gap-5' data-kt-user-table-toolbar='base'>
      <div className='align-items-center'>
        <DateRangePicker
          initialSettings={{
            startDate: start?.toDate(),
            endDate: end?.toDate(),
            ranges: {
              Today: [moment().toDate(), moment().toDate()],
              Yesterday: [
                moment().subtract(1, 'days').toDate(),
                moment().subtract(1, 'days').toDate(),
              ],
              'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
              'Last 30 Days': [moment().subtract(29, 'days').toDate(), moment().toDate()],
              'This Month': [moment().startOf('month').toDate(), moment().endOf('month').toDate()],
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
              'btn btn-sm fw-bold  d-flex align-items-center ps-4 pe-0',
              daterangepickerButtonClass
            )}
          >
            <div className='text-gray-600 fw-bold'>{label}</div>
            <KTIcon iconName='calendar-8' className='fs-1 ms-2 me-0' />
          </div>
        </DateRangePicker>
      </div>
      <button className='btn btn-primary btn-sm' type='button' onClick={onLoadSales}>
        Search
      </button>
    </div>
  )
}

export {SalesPaymentChannelListToolbar}
