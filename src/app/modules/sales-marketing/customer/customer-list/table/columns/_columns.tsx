// @ts-nocheck
import { Column } from 'react-table'
import { CustomerActionsCell } from './CustomerActionsCell'
import { CustomerCustomHeader } from './CustomerCustomHeader'
import { Customer } from '../../../core/_models'

const customerColumns: ReadonlyArray<Column<Customer>> = [
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Fullname' className='min-w-150px' />,
    accessor: 'full_name',
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Phone Number' className='min-w-125px' />,
    accessor: 'phone_number',
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Email' className='min-w-150px' />,
    accessor: 'email',
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Membership Status' className='min-w-50px' />,
    id: 'membership_status',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Membership Level' className='min-w-50px' />,
    id: 'membership_level',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_level ?? '-'}</label>,
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Point' className='min-w-50px' />,
    id: 'point',
    Cell: ({...props}) => <label>{props.data[props.row.index].point ?? '-'}</label>,
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Downline' className='min-w-50px' />,
    id: 'downline',
    Cell: ({...props}) => <label>{props.data[props.row.index].downline ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <CustomerCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <CustomerActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { customerColumns }

