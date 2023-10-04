// @ts-nocheck
import { Column } from 'react-table'
import { EmployeeModel } from '../../core/_models'
import { EmployeeActionCell } from './EmployeeActionsCell'
import { EmployeeCustomHeader } from './EmployeeCustomHeader'
import { EmployeeImageCell } from './EmployeeImageCell'

const employeeColumns: ReadonlyArray<Column<EmployeeModel>> = [
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <EmployeeCustomHeader tableProps={props} title='Profile Picture' className='min-w-125px' />,
    id: 'url_image',
    Cell: ({...props}) => <EmployeeImageCell data={props.data[props.row.index].url_image} />,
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
    accessor: 'job_title',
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
    accessor: 'join_date',
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <EmployeeActionCell id={props.data[props.row.index].id} />,
  },
]

export { employeeColumns }

