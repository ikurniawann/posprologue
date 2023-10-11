// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { PurchaseOrderInvoiceActionsCell } from './PurchaseOrderInvoiceActionsCell'
import { PurchaseOrderInvoiceCustomHeader } from './PurchaseOrderInvoiceCustomHeader'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Invoice No' className='min-w-125px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Invoice Date' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Due Date' className='min-w-125px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Invoice Aging' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    accessor: 'region',
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Outstanding' className='min-w-125px' />,
    accessor: 'city',
  },
  {
    Header: (props) => <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Total' className='min-w-125px' />,
    accessor: 'total',
  },
  {
    Header: (props) => (
      <PurchaseOrderInvoiceCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <PurchaseOrderInvoiceActionsCell id={props.data[props.row.index].id} />,
  },
]

export { outletColumns }

