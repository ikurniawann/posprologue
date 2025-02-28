// @ts-nocheck
import { Column } from 'react-table'
import { TableOutlet } from '../../../core/_models'
import { TableOutletActionsCell } from './TableOutletActionsCell'
import { TableOutletCustomHeader } from './TableOutletCustomHeader'
import { TableOutletGroupTableCell } from './TableOutletGroupTableCell'

const outletColumns: ReadonlyArray<Column<TableOutlet>> = [
  {
    Header: (props) => (
      <TableOutletCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <TableOutletCustomHeader tableProps={props} title='Group' className='min-w-125px' />
    ),
    accessor: 'table_group.name',
  },
  {
    Header: (props) => (
      <TableOutletCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <TableOutletCustomHeader tableProps={props} title='Pax' className='min-w-125px' />
    ),
    accessor: 'pax',
  },
  {
    Header: (props) => (
      <TableOutletCustomHeader tableProps={props} title='Status' className='min-w-125px' />
    ),
    accessor: 'status',
  },
  // {
  //   Header: (props) => (
  //     <TableOutletCustomHeader tableProps={props} title='Category Product' className='min-w-125px' />
  //   ),
  //   id: 'status',
  //   Cell: ({...props}) => <TableManagementOutletStatusCell product={props.data[props.row.index]} />,
  // },
  {
    Header: (props) => (
      <TableOutletCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <TableOutletActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { outletColumns }

