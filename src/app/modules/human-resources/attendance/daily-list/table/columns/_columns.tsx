// @ts-nocheck
import moment from 'moment'
import { Column } from 'react-table'
import { AttendanceReportCustomHeader } from './AttendanceReportCustomHeader'

const attendanceReportColumns: ReadonlyArray<Column<AssistanceTherapist>> = [
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='Date' className='min-w-125px' />
    ),
    accessor: 'date',
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader
        tableProps={props}
        title='Employee Name'
        className='min-w-125px'
      />
    ),
    accessor: 'fullname',
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />
    ),
    accessor: 'job_title',
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='Check-in' className='min-w-125px' />
    ),
    id: 'check_in_time',
    Cell: (props) => (
      <label>
        {props.data[props.row.index].check_in_time !== null
          ? moment(props.data[props.row.index].check_in_time).utc().format('HH:mm:ss')
          : ''}
      </label>
    ),
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='Check-out' className='min-w-125px' />
    ),
    id: 'check_out_time',
    Cell: (props) => (
      <label>
        {props.data[props.row.index].check_out_time
          ? moment(props.data[props.row.index].check_out_time).utc().format('HH:mm:ss')
          : ''}
      </label>
    ),
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader
        tableProps={props}
        title='Working Hour'
        className='min-w-125px'
      />
    ),
    id: 'total_hour_monthly',
    Cell: (props) => (
      <label>
        {props.data[props.row.index].total_hour_monthly} Hours
      </label>
    ),
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    accessor: 'brand_name',
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader tableProps={props} title='Sub-Brand' className='min-w-125px' />
    ),
    accessor: 'sub_brand_name',
  },
  {
    Header: (props) => (
      <AttendanceReportCustomHeader
        tableProps={props}
        title='Outlet Name'
        className='min-w-125px'
      />
    ),
    accessor: 'outlet_name',
  },
]

export { attendanceReportColumns }

