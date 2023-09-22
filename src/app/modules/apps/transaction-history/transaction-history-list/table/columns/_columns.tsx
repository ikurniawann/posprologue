// @ts-nocheck
import {Column} from 'react-table'
import {UserInfoCell} from './TransactionHistoryInfoCell'
import {UserLastLoginCell} from './TransactionHistoryLastLoginCell'
import {UserTwoStepsCell} from './TransactionHistoryTwoStepsCell'
import {UserActionsCell} from './TransactionHistoryActionsCell'
import {UserSelectionCell} from './TransactionHistorySelectionCell'
import {UserCustomHeader} from './TransactionHistoryCustomHeader'
import {UserSelectionHeader} from './TransactionHistorySelectionHeader'
import {User} from '../../core/_models'

const usersColumns: ReadonlyArray<Column<User>> = [
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='ID Transaction' className='min-w-125px' />,
    accessor: 'id_transaction',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Employee' className='min-w-125px' />,
    accessor: 'employee',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Order Date' className='min-w-125px' />,
    id: 'order_date',
    Cell: (props) => <label>{props.data[props.row.index].order_date}</label>
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Type' className='min-w-125px' />,
    accessor: 'type',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Therapist' className='min-w-125px' />,
    accessor: 'therapist',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Facility' className='min-w-125px' />,
    accessor: 'facility',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Customer' className='min-w-125px' />,
    accessor: 'customer',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Grand Total' className='min-w-125px' />,
    accessor: 'grand_total',
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    id: 'status',
    Cell: ({...props}) => <UserTwoStepsCell two_steps={props.data[props.row.index].status} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Actions' className='text-center min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <UserActionsCell id={props.data[props.row.index].id} />,
  },
  
  
  
  
  
  // {
  //   Header: (props) => <UserSelectionHeader tableProps={props} />,
  //   id: 'selection',
  //   Cell: ({...props}) => <UserSelectionCell id={props.data[props.row.index].id} />,
  // },
  // {
  //   Header: (props) => <UserCustomHeader tableProps={props} title='Name' className='min-w-125px' />,
  //   id: 'name',

  //   Cell: ({...props}) => <UserInfoCell user={props.data[props.row.index]} />,
  // },
  // {
  //   Header: (props) => <UserCustomHeader tableProps={props} title='Role' className='min-w-125px' />,
  //   accessor: 'role',
  // },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Last login' className='min-w-125px' />
  //   ),
  //   id: 'last_login',
  //   Cell: ({...props}) => <UserLastLoginCell last_login={props.data[props.row.index].last_login} />,
  // },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Two steps' className='min-w-125px' />
  //   ),
  //   id: 'two_steps',
  //   Cell: ({...props}) => <UserTwoStepsCell two_steps={props.data[props.row.index].two_steps} />,
  // },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Joined day' className='min-w-125px' />
  //   ),
  //   accessor: 'joined_day',
  // },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
  //   ),
  //   id: 'actions',
  //   Cell: ({...props}) => <UserActionsCell id={props.data[props.row.index].id} />,
  // },
]

export {usersColumns}
