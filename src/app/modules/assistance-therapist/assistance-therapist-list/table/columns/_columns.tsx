// @ts-nocheck
import moment from 'moment'
import {Column} from 'react-table'
import {AssistanceTherapistActionsCell} from './AssistanceTherapistActionsCell'
import {AssistanceTherapistCustomHeader} from './AssistanceTherapistCustomHeader'

const assistanceTherapistColumns: ReadonlyArray<Column<AssistanceTherapist>> = [
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader
        tableProps={props}
        title='Therapist'
        className='min-w-125px'
      />
    ),
    accessor: 'employee_name',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='From' className='min-w-125px' />
    ),
    accessor: 'outlet_before_name',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='To' className='min-w-125px' />
    ),
    accessor: 'outlet_after_name',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Date' className='min-w-125px' />
    ),
    id: 'created_at',
    Cell: (props) => (
      <label>{moment(props.data[props.row.index].created_at).format('DD MMMM yyyy')}</label>
    ),
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader
        tableProps={props}
        title='Supervisor'
        className='min-w-125px'
      />
    ),
    accessor: 'created_by_name',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader
        tableProps={props}
        title='Duration'
        className='min-w-125px'
      />
    ),
    id: 'duration',
    Cell: (props) => <label>{props.data[props.row.index].duration} Hours</label>,
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Status' className='min-w-125px' />
    ),
    id: 'status_perbantuan',
    Cell: (props) => (
      <label
        className={
          props.data[props.row.index].status_perbantuan.toLowerCase() === 'perbantuan'
            ? 'badge text-primary bg-light-primary'
            : 'badge text-info bg-light-info'
        }
      >
        {props.data[props.row.index].status_perbantuan}
      </label>
    ),
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <AssistanceTherapistActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_perbantuan}
      />
    ),
  },
]

export {assistanceTherapistColumns}
