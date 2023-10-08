// @ts-nocheck
import { Column } from 'react-table'
import { Employee } from '../../core/_models'
import { EmployeeActionCell } from './EmployeeActionsCell'
import { EmployeeCustomHeader } from './EmployeeCustomHeader'
import { EmployeeImageCell } from './EmployeeImageCell'
import { JobTitleCell } from './JobTitleCell'
import { JoinDateCell } from './JoinDateCell'

const employeeColumns: ReadonlyArray<Column<Employee>> = [
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Profile Picture' className='min-w-125px' />,
    id: 'url_image',
    Cell: ({...props}) => <EmployeeImageCell data={props.data[props.row.index].url_profile_picture} />,
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Fullname' className='min-w-125px' />,
    accessor: 'fullname',
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Nickname' className='min-w-125px' />,
    accessor: 'nickname',
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />,
    id: 'job_title',
    Cell: ({...props}) => <JobTitleCell employee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Phone Number' className='min-w-125px' />,
    accessor: 'phone_number',
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Email' className='min-w-125px' />,
    accessor: 'email',
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Join Date' className='min-w-125px' />,
    id: 'join_date',
    Cell: ({...props}) => <JoinDateCell employee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <EmployeeActionCell id={props.data[props.row.index].guid} />,
  },
]

export { employeeColumns }

