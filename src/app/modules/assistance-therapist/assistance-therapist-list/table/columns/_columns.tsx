// @ts-nocheck
import { Column } from 'react-table'
import { AssistanceTherapistActionsCell } from './AssistanceTherapistActionsCell'
import { AssistanceTherapistCustomHeader } from './AssistanceTherapistCustomHeader'

const assistanceTherapistColumns: ReadonlyArray<Column<AssistanceTherapist>> = [
  {
    Header: (props) => <AssistanceTherapistCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Therapist' className='min-w-125px' />
    ),
    accessor: 'signed_by',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='From' className='min-w-125px' />
    ),
    id: 'from',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='To' className='min-w-125px' />
    ),
    id: 'to',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Date' className='min-w-125px' />
    ),
    accessor: 'start_date',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Supervisor' className='min-w-125px' />
    ),
    accessor: 'created_by',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Duration' className='min-w-125px' />
    ),
    accessor: 'length',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Status' className='min-w-125px' />
    ),
    accessor: 'status',
  },
  {
    Header: (props) => (
      <AssistanceTherapistCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <AssistanceTherapistActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { assistanceTherapistColumns }

