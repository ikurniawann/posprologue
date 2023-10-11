// @ts-nocheck
import { Column } from 'react-table'
import { ContractEmployee } from '../../../core/_models'
import { ContractEmployeeActionCell } from './ContractEmployeeActionsCell'
import { ContractEmployeeCustomHeader } from './ContractEmployeeCustomHeader'
import { ContractEmployeeInfoCell } from './ContractEmployeeInfoCell'
import { OutletCell } from './OutletCell'

const contractEmployeeColumns: ReadonlyArray<Column<ContractEmployee>> = [
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Name' className='min-w-125px' />,
    id: 'name',
    Cell: ({...props}) => <ContractEmployeeInfoCell contractEmployee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    id: 'outlet',
    Cell: ({...props}) => <OutletCell contractEmployee={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Contract Type' className='min-w-125px' />,
    accessor: 'contract_type',
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />,
    accessor: 'job_title',
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Duration' className='min-w-125px' />,
    accessor: 'length_of_contract',
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    accessor: 'status',
  },
  {
    Header: (props) => (
      <ContractEmployeeCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ContractEmployeeActionCell id={props.data[props.row.index].guid} />,
  },
]

export { contractEmployeeColumns }

