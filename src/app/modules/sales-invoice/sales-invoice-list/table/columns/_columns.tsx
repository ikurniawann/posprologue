// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { SalesInvoiceActionsCell } from './SalesInvoiceActionsCell'
import { SalesInvoiceCustomHeader } from './SalesInvoiceCustomHeader'
import { SalesInvoiceStatusCell } from './SalesInvoiceStatusCell'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Invoice Number' className='min-w-125px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Invoice Date' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Due Date' className='min-w-125px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Invoice Aging' className='min-w-125px' />,
    accessor: 'region',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Outstanding' className='min-w-125px' />,
    accessor: 'city',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Total' className='min-w-125px' />,
    accessor: 'total',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    id: 'outlet_name',
    Cell: ({...props}) => <SalesInvoiceStatusCell two_steps={props.data[props.row.index].outlet_name} />,
  },
  {
    Header: (props) => (
      <SalesInvoiceCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <SalesInvoiceActionsCell id={props.data[props.row.index].id} />,
  },
]

export { outletColumns }

