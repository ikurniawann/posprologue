import { KTIcon } from '@/_metronic/helpers'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import clsx from 'clsx'
import moment from 'moment'
import { useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { FilterDropdownCoa } from './FilterDropdownCoa'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { useAuth } from '@/app/modules/auth'
import { useQueryClient } from 'react-query'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const JournalHistoryListToolbar = () => {
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const queryClient = useQueryClient()

  const [state, setState] = useState<DatePickerProps>({
    start: moment(),
    end: moment(),
  })

  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
  }

  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const [selectedCoa, setSelectedCoa] = useState<any>(null)
 
  const filterData = () => {
    queryClient.invalidateQueries()
    const formattedFromDateTime = moment(state.start).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDateTime = moment(state.end).format('YYYY-MM-DD') + 'T23:59:59.999999999Z'
    filterValue!.journal_date_from = formattedFromDateTime
    filterValue!.journal_date_to = formattedEndDateTime
    filterValue!.set_journal_date_range = true
    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  useEffect(() => {

    if(currentUser?.detail_data?.outlet?.outlet_id){
      setSelectedOutlet({value: currentUser?.detail_data?.outlet.outlet_id, label: currentUser?.detail_data?.outlet.outlet_name})
      updateState({
        filter: {
          ...filterValue, 
          set_outlet_id: Boolean(currentUser?.detail_data?.outlet.outlet_id), 
          outlet_id: currentUser?.detail_data?.outlet.outlet_id, 
          set_outlet_name: Boolean(currentUser?.detail_data?.outlet.outlet_name),
          outlet_name: currentUser?.detail_data?.outlet.outlet_name
        },
        ...updateState, 
      })
    }

  }, [])

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <div className='min-w-200px me-5'>
        <FilterDropdownOutlet
          placeholder='All Outlets'
          currentValue={selectedOutlet}
          onValueChange={(newValue) => {
            setSelectedOutlet(newValue)
            setFilterValue({
              ...filterValue,
              outlet_name: newValue && newValue.label,
              outlet_id: newValue && newValue.value,
              set_outlet_id: Boolean(newValue),
            })
          }}
          isDisabled={false}
        />
      </div>
      {/* <div className='min-w-200px me-5'>
        <FilterDropdownCoa
          placeholder='All Accounts'
          currentValue={selectedCoa}
          onValueChange={(newValue) => {
            setSelectedCoa(newValue)
            setFilterValue({
              ...filterValue,
              actor_outlet_name: newValue && newValue.label,
              actor_outlet_id: newValue && newValue.value,
              set_outlet_id: Boolean(newValue),
              set_outlet_name: Boolean(newValue),
            })
          }}
          isDisabled={false}
        />
      </div> */}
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
      <button className='btn btn-primary btn-sm me-5' type='button' onClick={filterData}>
        Search
      </button>
    </div>
  )
}

export { JournalHistoryListToolbar }

