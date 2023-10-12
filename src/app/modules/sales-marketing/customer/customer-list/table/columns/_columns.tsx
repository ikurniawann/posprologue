// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { CustomerActionsCell } from './CustomerActionsCell'
import { CustomerCustomHeader } from './CustomerCustomHeader'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Fullname' className='min-w-150px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Phone Number' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Email' className='min-w-150px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <CustomerCustomHeader tableProps={props} title='Total Order' className='min-w-50px' />,
    accessor: 'total_order',
  },
  {
    Header: (props) => (
      <CustomerCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <CustomerActionsCell id={props.data[props.row.index].id} />,
  },
]

export { outletColumns }

