import moment from 'moment'
import { useState } from 'react'
import { ClosingShiftHistoryListFilter } from './ClosingShiftHistoryListFilter'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const ClosingShiftHistoryListToolbar = () => {
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ClosingShiftHistoryListFilter />
    </div>
  )
}

export { ClosingShiftHistoryListToolbar }

