// @ts-nocheck
import {Column} from 'react-table'
import {Employee} from '../../core/_models'
import {EmployeeAccountInfoCell} from './EmployeeAcountInfoCell'
import {EmployeeActionCell} from './EmployeeActionsCell'
import {EmployeeCustomHeader} from './EmployeeCustomHeader'
import {EmployeeImageCell} from './EmployeeImageCell'
import {JobTitleCell} from './JobTitleCell'
import {JoinDateCell} from './JoinDateCell'
import { formatRupiah } from '@/app/utils'

const employeeColumns: ReadonlyArray<Column<Employee>> = [
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Fullname' className='min-w-125px' />
    ),
    id: 'full_name',
    accessor: 'full_name',
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />
    ),
    accessor: 'job.title',
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Outlet Name' className='min-w-125px' />
    ),
    id: 'outlet_name',
    accessor: 'outlet.name',
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Actual Sales' className='min-w-125px' />
    ),
    id: 'actual_sales',
    Cell: ({...props}) => (
      <span>Rp. {formatRupiah(props.data[props.row.index].actual_sales || 0)}</span>
    ),
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Target Sales' className='min-w-125px' />
    ),
    id: 'target_sales',
    Cell: ({...props}) => (
      <span>Rp. {formatRupiah(props.data[props.row.index].target_sales || 0)}</span>
    ),
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Actual Treatment' className='min-w-100px' />
    ),
    id: 'actual_treatment',
    Cell: ({...props}) => (
      <span>{formatRupiah(props.data[props.row.index].actual_treatment || 0)}</span>
    ),
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Target Treatment' className='min-w-100px' />
    ),
    id: 'target_treatment',
    Cell: ({...props}) => (
      <span>{formatRupiah(props.data[props.row.index].target_treatment || 0)}</span>
    ),
  },
  {
    Header: (props) => (
      <EmployeeCustomHeader tableProps={props} title='Action' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <EmployeeActionCell id={props.data[props.row.index].id} />,
  },
]

export {employeeColumns}
