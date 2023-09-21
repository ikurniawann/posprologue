import clsx from 'clsx'
import moment from 'moment'
import { useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { KTIcon } from '../../../../../../../_metronic/helpers'
import { useLayout } from '../../../../../../../_metronic/layout/core'
import { useListView } from '../../core/ListViewProvider'
import { TransactionHistoryListFilter } from './TransactionHistoryListFilter'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const TransactionHistoryListToolbar = () => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  const {config} = useLayout()
  const [showCreateAppModal, setShowCreateAppModal] = useState<boolean>(false)
  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })
  const daterangepickerButtonClass = config.app?.toolbar?.fixed?.desktop
    ? 'btn-light'
    : 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <div className='align-items-center me-3'>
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
              'btn btn-sm fw-bold  d-flex align-items-center px-4',
              daterangepickerButtonClass
            )}
          >
            <div className='text-gray-600 fw-bold'>{label}</div>
            <KTIcon iconName='calendar-8' className='fs-1 ms-2 me-0' />
          </div>
        </DateRangePicker>
      </div>

      <TransactionHistoryListFilter />
    </div>
  )
}

export { TransactionHistoryListToolbar }

