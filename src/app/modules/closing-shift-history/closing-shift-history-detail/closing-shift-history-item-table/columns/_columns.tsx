// @ts-nocheck
import { Column } from 'react-table'
import { HistoryItemCustomHeader } from './HistoryItemCustomHeader'
import { IntlProvider, FormattedNumber } from 'react-intl'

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
    accessor: 'employee_name',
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
    accessor: 'type_order',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Teraphist Name' className='min-w-125px' />
    ),
    accessor: 'teraphist_name',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Facility' className='min-w-125px' />
    ),
    accessor: 'type_facility',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Customer Name' className='min-w-125px' />
    ),
    accessor: 'customer_name',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Grand Total' className='min-w-125px' />
    ),
    id: 'grand_total',
    Cell: ({ ...props }) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber
          value={
            props.data[props.row.index]?.grand_total || 0
          }
        />
      </IntlProvider>
    )
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Payment Name' className='min-w-125px' />
    ),
    accessor: 'payment_name',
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
    Cell: (props) => <label className={'badge badge-success'}>{props.data[props.row.index]?.status_close_shift}</label>,
  },
]

export { transactionItemColumns }
