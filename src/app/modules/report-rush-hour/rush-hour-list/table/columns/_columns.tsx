// @ts-nocheck
import { Column } from 'react-table'
import { User } from '../../core/_models'
import { SalesCell } from './SalesCell'
import { UserCustomHeader } from './UserCustomHeader'

const usersColumns: ReadonlyArray<Column<User>> = [
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Time' className='min-w-125px' />,
    id: 'time',
    accessor: 'time',
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Quantity' className='min-w-125px' />
    ),
    id: 'qty',
    accessor: 'qty',
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Quantity %' className='min-w-125px' />
    ),
    id: 'qty_perc',
    accessor: 'qty_perc',
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Transaction' className='min-w-125px' />
    ),
    accessor: 'transaction',
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Transaction %' className='min-w-125px' />
    ),
    accessor: 'transaction_perc',
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Sales' className='min-w-125px' />
    ),
    id: 'sales',
    Cell: ({ ...props }) => <SalesCell total={props.data[props.row.index].sales} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Sales %' className='min-w-125px' />
    ),
    accessor: 'sales_perc',
  },
]

export { usersColumns }

