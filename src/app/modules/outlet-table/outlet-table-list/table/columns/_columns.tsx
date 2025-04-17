// @ts-nocheck
import {Column} from 'react-table'
import {IOutlet} from '../../core/_models'
import {OutletActionsCell} from './OutletActionsCell'
import {OutletCustomHeader} from './OutletCustomHeader'
import {OutletNameCell} from './OutletNameCell'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <OutletCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <OutletCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'region_name',
    Cell: (props) => <OutletNameCell outlet={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <OutletCustomHeader tableProps={props} title='Code' className='min-w-125px' />
    ),
    accessor: 'outlet_code',
  },
  {
    Header: (props) => (
      <OutletCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    accessor: 'brand_name',
  },
  {
    Header: (props) => (
      <OutletCustomHeader tableProps={props} title='Sub Brand' className='min-w-100px' />
    ),
    accessor: 'sub_brand_name',
  },

  {
    Header: (props) => (
      <OutletCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <OutletActionsCell id={props.data[props.row.index].guid} />,
  },
]

export {outletColumns}
