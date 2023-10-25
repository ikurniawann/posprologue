// @ts-nocheck
import moment from 'moment'
import { Column } from 'react-table'
import { CreateAssistanceTherapistActionsCell } from './CreateAssistanceTherapistActionsCell'
import { CreateAssistanceTherapistCustomHeader } from './CreateAssistanceTherapistCustomHeader'

const createAssistanceTherapistColumns: ReadonlyArray<Column<AssistanceTherapist>> = [
  {
    Header: (props) => <CreateAssistanceTherapistCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='Employee' className='min-w-125px' />
    ),
    accessor: 'employee_name',
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='From' className='min-w-125px' />
    ),
    accessor: 'outlet_before_name',
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='To' className='min-w-125px' />
    ),
    accessor: 'outlet_after_name',
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <CreateAssistanceTherapistActionsCell id={props.row.index} />,
  },
]

export { createAssistanceTherapistColumns }

