// @ts-nocheck
import { Column } from 'react-table'
import { User } from '../../core/_models'
import { UserManagementActionsCell } from './UserManagementActionsCell'
import { UserManagementCustomHeader } from './UserManagementCustomHeader'

const usersColumns: ReadonlyArray<Column<User>> = [
  // {
  //   Header: (props) => <UserSelectionHeader tableProps={props} />,
  //   id: 'selection',
  //   Cell: ({...props}) => <UserSelectionCell id={props.data[props.row.index].id} />,
  // },
  {
    Header: (props) => <UserManagementCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => <UserManagementCustomHeader tableProps={props} title='Brand' className='min-w-125px' />,
    id: 'last_login',
    Cell: ({...props}) => <label>Alaya</label>,
  },
  {
    Header: (props) => <UserManagementCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />,
    accessor: 'role',
  },
  {
    Header: (props) => (
      <UserManagementCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <UserManagementActionsCell id={props.data[props.row.index].id} />,
  },
]

export { usersColumns }

