import { Link } from 'react-router-dom'
import { KTIcon } from '@/_metronic/helpers'
import { getOutlets } from '@/app/modules/outlet/core/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { useEffect, useState } from 'react'
import Select, { components } from 'react-select'
import clsx from 'clsx'
import { useListView } from '@/app/modules/partner-organization/core/ListViewProvider'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const SalesByProductListToolbar = () => {
  const { setItemIdForUpdate } = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }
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

  const [outlets, setOutlets] = useState<Array<any>>([])

  const fetchOutlets = async () => {
    try {
      const res = await getOutlets(initialFilterOutlet)
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(
          (res?.response?.data || []).map((x) => ({
            label: x.name,
            value: x.guid,
          }))
        )
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchOutlets()
  }, [])

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <Select
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
          }),
        }}
        components={{
          IndicatorSeparator: null,
          DropdownIndicator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-1 px-1 border-0')}
            />
          ),
          Placeholder: (props) => (
            <components.Placeholder {...props} className={clsx(props.className)} />
          ),
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
          ),
          Input: (props) => <components.Input {...props} />,
        }}
        isMulti
        options={outlets}
        className='min-w-200px me-5'
        placeholder='Select Outlet'
      // value={value}
      // onChange={onChange}
      // isDisabled={isDisabled}
      // placeholder='Tipe fasilitas'
      // options={options}
      // onBlur={onBlur}
      />
      <Select
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
          }),
        }}
        components={{
          IndicatorSeparator: null,
          DropdownIndicator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-1 px-1 border-0')}
            />
          ),
          Placeholder: (props) => (
            <components.Placeholder {...props} className={clsx(props.className)} />
          ),
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
          ),
          Input: (props) => <components.Input {...props} />,
        }}
        options={outlets}
        className='min-w-200px me-5'
        placeholder='Select Account'
      // value={value}
      // onChange={onChange}
      // isDisabled={isDisabled}
      // placeholder='Tipe fasilitas'
      // options={options}
      // onBlur={onBlur}
      />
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
      <button className='btn btn-primary btn-sm me-5' type='button'>
        Search
      </button>
    </div>
  )
}

export { SalesByProductListToolbar }
