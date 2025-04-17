// @ts-nocheck
import { Column } from 'react-table'
import { TableGroup } from '../../../core/_models'
import { TableGroupCustomHeader } from './TableGroupCustomHeader'
import { TableGroupActionsCell } from './TableGroupActionsCell'
import { TableGroupStatusCell } from './TableGroupStatusCell'

const outletColumns: ReadonlyArray<Column<TableGroup>> = [
  {
    Header: (props) => (
      <TableGroupCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <TableGroupCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  // {
  //   Header: (props) => (
  //     <TableGroupCustomHeader tableProps={props} title='Status' className='min-w-125px' />
  //   ),
  //   accessor: 'status',
  // },
  {
    Header: (props) => <TableGroupCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'status',
    Cell: ({ ...props }) => <TableGroupStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <TableGroupCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <TableGroupActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { outletColumns }

