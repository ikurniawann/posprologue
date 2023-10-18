// @ts-nocheck
import { Column } from 'react-table'
import { OutletContract } from '../../core/_models'
import { ExpiringContractCustomHeader } from './ExpiringContractCustomHeader'

const expiringContractColumns: ReadonlyArray<Column<OutletContract>> = [
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'name',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Start Date' className='min-w-125px' />
    ),
    accessor: 'start_date',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='End Date' className='min-w-125px' />
    ),
    accessor: 'end_date',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Length' className='min-w-125px' />
    ),
    accessor: 'length',
  },
]

export { expiringContractColumns }

