import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {FilterOutlet, initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {useEffect, useState} from 'react'
import Select, {components} from 'react-select'
import clsx from 'clsx'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {ProductPriceListSearchComponent} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-list/components/header/ProductPriceListSearchComponent'
import {useQueryRequest} from '@/app/modules/raw-material-stock-opname/core/QueryRequestProvider'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {useAuth} from '@/app/modules/auth'

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const enumStatusOptions = [
  {
    label: 'Draft',
    value: 'Draft',
  },
  {
    label: 'Waiting For Approval',
    value: 'Waiting For Approval',
  },
  {
    label: 'Rejected',
    value: 'Rejected',
  },
  {
    label: 'Finished',
    value: 'Finished',
  },
]

const ProductPriceListToolbar = () => {
  const {currentUser} = useAuth()
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }
  const {updateState, state} = useQueryRequest()

  const [outlets, setOutlets] = useState<Array<any>>([])
  const [dateState, setDateState] = useState<DatePickerProps>({
    start: moment().startOf('month'),
    end: moment(),
  })
  const [outletState, setOutletState] = useState<any>()
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'
  const {start, end} = dateState
  const dateLabel = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setDateState({start, end})
    updateState({
      filter: {
        ...state.filter,
        set_created_at: true,
        created_at_from: start.toISOString(),
        created_at_to: end.toISOString(),
      },
    })
  }

  const handleChangeFilter = (field: string) => (e: any) => {
    switch (field) {
      case 'outlet_id':
        setOutletState(e)
        updateState({
          filter: {
            ...state.filter,
            [`set_${field}`]: e.value !== 'All' ? true : false,
            [`${field}`]: e.value !== 'All' ? e.value : '',
          },
        })
        break
      case 'stock_opname_status':
        setOutletState(e)
        updateState({
          filter: {
            ...state.filter,
            [`set_${field}`]: e.length > 0 ? true : false,
            [`${field}`]: e.map((item: any) => item.value),
          },
        })
        break
    }
  }

  const fetchOutlets = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterOutlet.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterOutlet>

      const res = await getOutlets(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await fetchOutlets(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    if (currentUser) {
      setOutletState({
        label: currentUser?.detail_data?.outlet?.name,
        value: currentUser?.detail_data?.outlet?.guid,
      })
      updateState({
        filter: {
          ...state.filter,
          set_outlet_id: Boolean(currentUser?.detail_data?.outlet?.guid),
          outlet_id: currentUser?.detail_data?.outlet?.guid,
        },
      })
    }
  }, [currentUser])

  return (
    <div>
      <div className='d-flex align-items-center' data-kt-user-table-toolbar='base'>
        {/* <ProductPriceListSearchComponent /> */}
        <DropdownSelectAsyncPaginate
          className='min-w-250px me-5'
          key={'outlets'}
          loadOptions={loadOptions}
          value={outletState}
          isDisabled={outletState?.value}
          onChange={handleChangeFilter('outlet_id')}
          placeholder='Select Outlets'
        />
        {/* <DateRangePicker
          initialSettings={{
            startDate: dateState.start.toDate(),
            endDate: dateState.end.toDate(),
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
            <div className='text-gray-600 fw-bold'>{dateLabel}</div>
            <KTIcon iconName='calendar-8' className='fs-1 ms-2 me-0' />
          </div>
        </DateRangePicker> */}
        {/* <button className='btn btn-primary btn-sm me-5' type='button'>
            Submit
          </button> */}
      </div>
    </div>
  )
}

export {ProductPriceListToolbar}
