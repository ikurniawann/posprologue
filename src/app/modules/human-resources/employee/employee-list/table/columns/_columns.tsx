// @ts-nocheck
import {Column} from 'react-table'
import {Employee} from '../../core/_models'
import {EmployeeActionCell} from './EmployeeActionsCell'
import {EmployeeCustomHeader} from './EmployeeCustomHeader'
import {FullnameCell} from './FullnameCell'
import {JobTitleCell} from './JobTitleCell'
import {JoinDateCell} from './JoinDateCell'
import {OutletCell} from './OutletCell'

const employeeColumns: ReadonlyArray<Column<Employee>> = [
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='NO' className='min-w-50px text-start' />
    ),
    id: 'no',
    Cell: (props) => <span className='text-gray-600'>{props.row.index + 1}</span>,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='FULLNAME' className='min-w-200px' />
    ),
    id: 'fullname',
    Cell: ({...props}) => <FullnameCell employee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='JOB' className='min-w-100px' />
    ),
    id: 'job_title',
    Cell: ({...props}) => <JobTitleCell employee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='JOIN DATE' className='min-w-120px' />
    ),
    id: 'join_date',
    Cell: ({...props}) => <JoinDateCell employee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='OUTLET' className='min-w-180px' />
    ),
    id: 'outlet',
    Cell: ({...props}) => <OutletCell employee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <EmployeeActionCell id={props.data[props.row.index].guid} />,
  },
]

export {employeeColumns}
