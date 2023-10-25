// @ts-nocheck
import { Column } from 'react-table'
import { CreateAssistanceTherapistActionsCell } from './CreateAssistanceTherapistActionsCell'
import { CreateAssistanceTherapistCustomHeader } from './CreateAssistanceTherapistCustomHeader'

const createAssistanceTherapistColumns: ReadonlyArray<Column<any>> = [
  {
    Header: (props) => <CreateAssistanceTherapistCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='Employee' className='min-w-125px' />
    ),
    id: 'employee',
    Cell: (props) => <label>{props.data[props.row.index].employee.label}</label>,
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='From' className='min-w-125px' />
    ),
    id: 'outlet_from',
    Cell: (props) => <label>{props.data[props.row.index].outlet_from.label}</label>,
  },
  {
    Header: (props) => (
      <CreateAssistanceTherapistCustomHeader tableProps={props} title='To' className='min-w-125px' />
    ),
    id: 'outlet_to',
    Cell: (props) => <label>{props.data[props.row.index].outlet_to.label}</label>,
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

