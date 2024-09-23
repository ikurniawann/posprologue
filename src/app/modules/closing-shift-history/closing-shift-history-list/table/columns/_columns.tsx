// @ts-nocheck
import {CellProps, Column} from 'react-table'
import {ClosingShiftHistoryActionsCell} from './ClosingShiftHistoryActionsCell'
import {ClosingShiftHistoryCustomHeader} from './ClosingShiftHistoryCustomHeader'
import {List} from '@/app/modules/report-transaction/core/_models'
import moment from 'moment'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {ShiftTransaction} from '../../core/_models'

const closingShiftHistoryColumns: ReadonlyArray<Column<ShiftTransaction>> = [
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => {
      return <label className='text-nowrap'>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'outlet_name',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <label className='text-nowrap'>{props.row.original?.outlet?.outlet_name || '-'}</label>
    ),
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='Start Date'
        className='min-w-125px'
      />
    ),
    id: 'start_date',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <label className='text-nowrap'>
        {moment(props.row.original?.start_date_transaction).format('DD MMMM yyyy hh:mm A') || '-'}
      </label>
    ),
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='End Date'
        className='min-w-125px'
      />
    ),
    id: 'end_date',
    Cell: ({...props}: CellProps<ShiftTransaction>) => {
      if (props.row.original?.end_date_transaction) {
        return (
          <label className='text-nowrap'>
            {moment(props.row.original?.end_date_transaction).format('DD MMMM yyyy hh:mm A') || '-'}
          </label>
        )
      }

      return <></>
    },
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='Closing Shift Date'
        className='min-w-125px'
      />
    ),
    id: 'closing_shift_date',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <label className='text-nowrap'>
        {moment(props.row.original?.created_at).format('DD MMMM yyyy') || '-'}
      </label>
    ),
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='Transactions'
        className='min-w-125px'
      />
    ),
    id: 'transactions',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <label>{props.row.original?.total_transaction || '0'}</label>
    ),
  },
  // {
  //   Header: (props) => (
  //     <ClosingShiftHistoryCustomHeader tableProps={props} title='Product' className='min-w-125px' />
  //   ),
  //   id: 'treatment',
  //   Cell: ({...props}) => <label>{props.row.original?.total || '0'}</label>,
  // },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='Revenue Exclude Tax Service'
        className='min-w-125px text-nowrap'
      />
    ),
    id: 'revenue_exclude_tax_service',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber value={props.row.original?.total_revenue_exclude_tax_service || 0} />
      </IntlProvider>
    ),
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader tableProps={props} title='Tax' className='min-w-125px' />
    ),
    id: 'tax',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber value={props.row.original?.total_tax || 0} />
      </IntlProvider>
    ),
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader tableProps={props} title='Service' className='min-w-125px' />
    ),
    id: 'service',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber value={props.row.original?.total_service || 0} />
      </IntlProvider>
    ),
  },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='Grand Total'
        className='min-w-125px'
      />
    ),
    id: 'total_grandtotal',
    Cell: ({...props}: CellProps<ShiftTransaction>) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber value={props.row.original?.total_grandtotal || 0} />
      </IntlProvider>
    ),
  },
  // {
  //   Header: (props) => (
  //     <ClosingShiftHistoryCustomHeader tableProps={props} title='Revenue Share To Outlet' className='min-w-125px' />
  //   ),
  //   id: 'revenue_share_to_outlet',
  //   Cell: ({ ...props }) => (
  //     <IntlProvider locale='id'>
  //       Rp <FormattedNumber
  //         value={
  //           props.row.original.reve || 0
  //         }
  //       />
  //     </IntlProvider>
  //   )
  // },
  // {
  //   Header: (props) => (
  //     <ClosingShiftHistoryCustomHeader tableProps={props} title='Revenue Share To Hotel' className='min-w-125px' />
  //   ),
  //   id: 'revenue_share_to_hotel',
  //   Cell: ({ ...props }) => (
  //     <IntlProvider locale='id'>
  //       Rp <FormattedNumber
  //         value={
  //           props.row.original.reven || 0
  //         }
  //       />
  //     </IntlProvider>
  //   )
  // },
  // {
  //   Header: (props) => (
  //     <ClosingShiftHistoryCustomHeader tableProps={props} title='Service Share To Outlet' className='min-w-125px' />
  //   ),
  //   id: 'service_share_to_outlet',
  //   Cell: ({ ...props }) => (
  //     <IntlProvider locale='id'>
  //       Rp <FormattedNumber
  //         value={
  //           props.row.original.service || 0
  //         }
  //       />
  //     </IntlProvider>
  //   )
  // },
  // {
  //   Header: (props) => (
  //     <ClosingShiftHistoryCustomHeader tableProps={props} title='Service Share To Hotel' className='min-w-125px' />
  //   ),
  //   id: 'service_share_to_hotel',
  //   Cell: ({ ...props }) => (
  //     <IntlProvider locale='id'>
  //       Rp <FormattedNumber
  //         value={
  //           props.data[props.row.index]?.total_service_share_to_partner || 0
  //         }
  //       />
  //     </IntlProvider>
  //   )
  // },
  {
    Header: (props) => (
      <ClosingShiftHistoryCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <ClosingShiftHistoryActionsCell
        id={props.data[props.row.index].guid}
        list={props.row.original}
      />
    ),
  },
]

export {closingShiftHistoryColumns}
