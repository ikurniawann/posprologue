// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { MainStatusCell } from './MainStatusCell'
import { PrinterActionsCell } from './PrinterActionsCell'
import { PrinterCustomHeader } from './PrinterCustomHeader'
import { PrinterStatusCell } from './PrinterStatusCell'
import { PrinterIsMainCell } from './PrinterIsMainCell'
import { PrinterCategoryProductCell } from './PrinterCategoryProductCell'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <PrinterCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <PrinterCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <PrinterCustomHeader tableProps={props} title='IP Address' className='min-w-125px' />
    ),
    accessor: 'ip_address',
  },
  {
    Header: (props) => (
      <PrinterCustomHeader tableProps={props} title='Category Product' className='min-w-125px' />
    ),
    id: 'category_product',
    Cell: ({...props}) => <PrinterCategoryProductCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <PrinterCustomHeader tableProps={props} title='Main Printer' className='min-w-125px' />
    ),
    id: 'is_main',
    Cell: ({...props}) => <PrinterIsMainCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <PrinterCustomHeader tableProps={props} title='Status' className='min-w-125px' />
    ),
    id: 'status',
    Cell: ({...props}) => <PrinterStatusCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <PrinterCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <PrinterActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { outletColumns }

