// @ts-nocheck
import {Column} from 'react-table'
import {RushHourCustomHeader} from './RushHourCustomHeader'
import {SalesCell} from './SalesCell'

const rushHourColumns: ReadonlyArray<Column<any>> = [
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Time' className='min-w-125px' />
    ),
    id: 'time',
    Cell: ({...props}) => <SalesCell total={props.data[props.row.index].times} />,
  },
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Quantity' className='min-w-125px' />
    ),
    id: 'qty',
    Cell: ({...props}) => <SalesCell total={props.data[props.row.index].total_qtys} />,
  },
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Quantity %' className='min-w-125px' />
    ),
    id: 'qty_perc',
    Cell: ({...props}) => <SalesCell total={props.data[props.row.index].percentage_total_qtys} />,
  },
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Transaction' className='min-w-125px' />
    ),
    id: 'transaction',
    Cell: ({...props}) => <SalesCell total={props.data[props.row.index].total_transaction} />,
  },
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Transaction %' className='min-w-125px' />
    ),
    id: 'transaction_perc',
    Cell: ({...props}) => (
      <SalesCell total={props.data[props.row.index].percentage_total_transactions} />
    ),
  },
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Revenue' className='min-w-125px' />
    ),
    id: 'sales',
    Cell: ({...props}) => <SalesCell total={props.data[props.row.index].total_sales} />,
  },
  {
    Header: (props) => (
      <RushHourCustomHeader tableProps={props} title='Revenue %' className='min-w-125px' />
    ),
    id: 'sales_perc',
    Cell: ({...props}) => <SalesCell total={props.data[props.row.index].percentage_total_sales} />,
  },
]

export {rushHourColumns}
