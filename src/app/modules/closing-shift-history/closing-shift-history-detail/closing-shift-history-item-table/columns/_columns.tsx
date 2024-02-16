// @ts-nocheck
import { Column } from 'react-table'
import { HistoryItemCustomHeader } from './HistoryItemCustomHeader'
import { IntlProvider, FormattedNumber } from 'react-intl'
import moment from 'moment'

const transactionItemColumns: ReadonlyArray<Column<ClosingShiftHistory>> = [
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='ID' className='min-w-125px' />
    ),
    accessor: 'transaction_number',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Employee Name' className='min-w-125px' />
    ),
    id: 'employee_name',
    Cell: (props) => <label>{props.data[props.row.index]?.employee?.name ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Order Date' className='min-w-125px' />
    ),
    id: 'order_date',
    Cell: ({...props}) => <label>{moment(props.data[props.row.index]?.order_date).format('DD MMMM yyyy') || '-'}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Type' className='min-w-125px' />
    ),
    id: 'type_order',
    Cell: (props) => <label>{props.data[props.row.index]?.type_order ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Teraphist Name' className='min-w-125px' />
    ),
    id: 'teraphist_name',
    Cell: (props) => <label>{props.data[props.row.index]?.teraphist?.name ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Facility' className='min-w-125px' />
    ),
    id: 'type_facility',
    Cell: (props) => <label>{props.data[props.row.index]?.type_facility ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Customer Name' className='min-w-125px' />
    ),
    id: 'customer_name',
    Cell: (props) => <label>{props.data[props.row.index]?.customer?.name ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Grand Total' className='min-w-125px' />
    ),
    id: 'grandtotal',
    Cell: ({ ...props }) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber
          value={
            props.data[props.row.index]?.grandtotal || 0
          }
        />
      </IntlProvider>
    )
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Payment Name' className='min-w-125px' />
    ),
    accessor: 'payment_channel_name',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Status Transaction' className='min-w-50px' />
    ),
    id: 'status_transaction',
    Cell: (props) => <label className={'badge badge-success'}>{props.data[props.row.index]?.status_transaction}</label>,
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Status Closed Shift' className='min-w-50px' />
    ),
    id: 'status_close_shift',
    Cell: (props) => <label className={props.data[props.row.index]?.status_close_shift? 'badge badge-success' : 'badge badge-secondary'}>{props.data[props.row.index]?.status_close_shift?.toString()}</label>,
  },
]

export { transactionItemColumns }
