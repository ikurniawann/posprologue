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

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const JournalHistoryListToolbar = () => {
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)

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
    const formattedFromDateTime = moment(state.start).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDateTime = moment(state.end).format('YYYY-MM-DD') + 'T23:59:00.000Z'
    filterValue!.journal_date_from = formattedFromDateTime
    filterValue!.journal_date_to = formattedEndDateTime
    filterValue!.set_journal_date_range = true
    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10000
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadCoa = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCOA
      requestBody!.filter!.set_account_name = inputValue !== ''
      requestBody!.filter!.account_name = inputValue
      requestBody!.filter!.set_account_code = inputValue !== ''
      requestBody!.filter!.account_code = inputValue
      requestBody!.limit = 10000
      const data = await getCoaDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.id,
        label: '(' + item?.account_code + ') ' + item?.account_name?.en,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  useEffect(() => {

    if(currentUser?.detail_data?.outlet){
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
          placeholder='Select Outlet'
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
      <div className='min-w-200px me-5'>
        <FilterDropdownCoa
          placeholder='Select Account'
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
      </div>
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

