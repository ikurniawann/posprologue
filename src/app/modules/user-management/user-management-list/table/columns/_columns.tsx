// @ts-nocheck
import {Column} from 'react-table'
import {IamAccess} from '../../core/_models'
import {UserManagementActionsCell} from './UserManagementActionsCell'
import {UserManagementCustomHeader} from './UserManagementCustomHeader'

const usersColumns: ReadonlyArray<Column<IamAccess>> = [
  {
    Header: (props) => (
      <UserManagementCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <UserManagementCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    id: 'brand_name',
    Cell: ({...props}) => <label>{props.data[props.row.index].brand_id?.name}</label>,
  },
  {
    Header: (props) => (
      <UserManagementCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />
    ),
    id: 'job_title',
    Cell: ({...props}) => <label>{props.data[props.row.index].job_id?.name}</label>,
  },
  {
    Header: (props) => (
      <UserManagementCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <UserManagementActionsCell id={props.data[props.row.index].guid} />,
  },
]

export {usersColumns}
