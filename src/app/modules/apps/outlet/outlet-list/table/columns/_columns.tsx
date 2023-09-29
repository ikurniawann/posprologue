// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { OutletActionCell } from './OutletActionsCell'
import { OutletCustomHeader } from './OutletCustomHeader'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='Brand' className='min-w-125px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='Sub Brand' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='Area' className='min-w-125px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='Region' className='min-w-125px' />,
    accessor: 'region',
  },
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='City' className='min-w-125px' />,
    accessor: 'city',
  },
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='Outlet Name' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => (
      <OutletCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <OutletActionCell id={props.data[props.row.index].id} />,
  },
]

export { outletColumns }

