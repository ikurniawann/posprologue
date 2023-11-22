import { Link } from 'react-router-dom'
import { KTIcon } from '@/_metronic/helpers'
import { getOutlets } from '@/app/modules/outlet/core/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { useEffect, useState } from 'react'
import Select, { components } from 'react-select'
import clsx from 'clsx'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const JournalHistoryListToolbar = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)

  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(29, 'days'),
    end: moment(),
  })

  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({ start, end })
  }

  const { start, end } = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  const filterData = () => {
    const formattedFromDateTime = moment(state.start).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDateTime = moment(state.end).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    filterValue!.journal_date_from = formattedFromDateTime
    filterValue!.journal_date_to = formattedEndDateTime
    filterValue!.set_journal_date_range = true;
    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet;
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50;
      const data = await getOutletDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadCoa = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCOA;
      requestBody!.filter!.set_account_name = inputValue !== ''
      requestBody!.filter!.account_name = inputValue
      requestBody!.filter!.set_account_code = inputValue !== ''
      requestBody!.filter!.account_code = inputValue
      requestBody!.limit = 50;
      const data = await getCoaDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.id,
        label: item?.account_name?.en,
        // label: item.account_name?.en, 
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <div className='min-w-200px me-5'>
        <DropdownAsyncSelect
          loadOptions={loadOutlet}
          placeholder='Select Outlet'
          isClearable
          value={filterValue?.outlet_id ? { label: filterValue?.outlet_name, value: filterValue?.outlet_id } : null}
          onChange={(e: any) => setFilterValue({ ...filterValue, outlet_name: e?.label, outlet_id: e?.value, set_outlet_id: Boolean(e?.value) })}
        />
      </div>
      <div className='min-w-200px me-5'>
        <DropdownAsyncSelect
          loadOptions={loadCoa}
          placeholder='Select Account'
          isClearable
          value={filterValue?.actor_outlet_id ? { label: filterValue?.actor_outlet_name, value: filterValue?.actor_outlet_id } : null}
          onChange={(e: any) => setFilterValue({ ...filterValue, actor_outlet_name: e?.label, actor_outlet_id: e?.value })}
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
      <button
        className='btn btn-primary btn-sm me-5'
        type='button'
        onClick={filterData}>
        Search
      </button>
    </div>
  )
}

export { JournalHistoryListToolbar }
