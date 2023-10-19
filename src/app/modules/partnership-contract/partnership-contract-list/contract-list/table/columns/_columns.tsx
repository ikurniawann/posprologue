// @ts-nocheck
import { Column } from 'react-table'
import { OutletContract } from '../../core/_models'
import { ContractActionsCell } from './ContractActionsCell'
import { ContractCustomHeader } from './ContractCustomHeader'

const contractColumns: ReadonlyArray<Column<OutletContract>> = [
  {
    Header: (props) => <ContractCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => (
      <ContractCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'name',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
  {
    Header: (props) => (
      <ContractCustomHeader tableProps={props} title='Start Date' className='min-w-125px' />
    ),
    accessor: 'start_date',
  },
  {
    Header: (props) => (
      <ContractCustomHeader tableProps={props} title='End Date' className='min-w-125px' />
    ),
    accessor: 'end_date',
  },
  {
    Header: (props) => (
      <ContractCustomHeader tableProps={props} title='Length' className='min-w-125px' />
    ),
    accessor: 'length',
  },
  {
    Header: (props) => (
      <ContractCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ContractActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { contractColumns }

