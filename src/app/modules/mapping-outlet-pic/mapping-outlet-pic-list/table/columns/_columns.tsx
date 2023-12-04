// @ts-nocheck
import {Column} from 'react-table'
import {MappingOutletPicActionsCell} from './MappingOutletPicActionsCell'
import {MappingOutletPicCustomHeader} from './MappingOutletPicCustomHeader'
import {MappingOutletPic} from '../../../core/_models'
import {SalesTargetCell} from './SalesTargetCell'
import {MonthCell} from './MonthCell'
import {IndexCell} from './IndexCell'

const forecaseTargetSalesColumns: ReadonlyArray<Column<MappingOutletPic>> = [
  {
    Header: (props) => (
      <MappingOutletPicCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => (
      <MappingOutletPicCustomHeader tableProps={props} title='Full Name' className='min-w-125px' />
    ),
    id: 'full_name',
    Cell: (props) => (
      <label className='d-flex flex-column'>
        <span className='fw-bold'>{props.data[props.row.index].employee_data?.fullname} </span>
        <span className='text-muted fst-italic'>
          {props.data[props.row.index].employee_data?.job?.job_name}
        </span>
      </label>
    ),
  },
  {
    Header: (props) => (
      <MappingOutletPicCustomHeader tableProps={props} title='Role' className='min-w-125px' />
    ),
    id: 'role',
    Cell: (props) => <label>{props.data[props.row.index].role}</label>,
  },
  {
    Header: (props) => (
      <MappingOutletPicCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'count_outlet',
    Cell: (props) => <label>{props.data[props.row.index].count_outlet} Outlet</label>,
  },
  {
    Header: (props) => (
      <MappingOutletPicCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <MappingOutletPicActionsCell id={props.data[props.row.index].employee_guid} />
    ),
  },
]

export {forecaseTargetSalesColumns}
