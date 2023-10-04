// @ts-nocheck
import { Column } from 'react-table'
import { IContractEmployee } from '../../core/_models'
import { ContractEmployeeActionCell } from './ContractEmployeeActionsCell'
import { ContractEmployeeCustomHeader } from './ContractEmployeeCustomHeader'
import { ContractEmployeeInfoCell } from './ContractEmployeeInfoCell'

const outletColumns: ReadonlyArray<Column<IContractEmployee>> = [
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Name' className='min-w-125px' />,
    id: 'name',
    Cell: ({...props}) => <ContractEmployeeInfoCell user={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Contract Type' className='min-w-125px' />,
    accessor: 'contract_type',
  },
  // {
  //   Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Contract Status' className='min-w-125px' />,
  //   accessor: 'contract_status',
  // },
  // {
  //   Header: (props) => <ContractEmployeeCustomHeader tableProps={props} title='Department' className='min-w-125px' />,
  //   accessor: 'department',
  // },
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
    Cell: ({...props}) => <ContractEmployeeActionCell id={props.data[props.row.index].id} />,
  },
]

export { outletColumns }

