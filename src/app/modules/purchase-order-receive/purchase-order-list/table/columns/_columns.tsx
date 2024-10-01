import {Column} from 'react-table'
import {PurchaseOrderDummy, ReceivePurchaseOrder} from '../../../core/_models'
import {CustomHeaderColumn} from './CustomHeaderColumn'
import {PurchaseOrderActionsCell} from './PurchaseOrderActionsCell'
import {PurchaseOrderCustomHeader} from './PurchaseOrderCustomHeader'
import {PurchaseOrderDateCell} from './PurchaseOrderDateCell'
import {PurchaseOrderGrandTotalCell} from './PurchaseOrderGrandTotalCell'
import {PurchaseOrderOutletCell} from './PurchaseOrderOutletCell'
import {PurchaseOrderPicCell} from './PurchaseOrderPicCell'
import {PurchaseOrderPoNumberCell} from './PurchaseOrderPoNumberCell'
import {PurchaseOrderReceiveNumberCell} from './PurchaseOrderReceiveNumberCell'
import {PurchaseOrderStatusCell} from './PurchaseOrderStatusCell'
import {PurchaseOrderSupplierCell} from './PurchaseOrderSupplierCell'
import {PurchaseOrderInvoiceStatusCell} from './PurchaseOrderInvoiceStatusCell'

const purchaseOrderColumns: ReadonlyArray<Column<ReceivePurchaseOrder>> = [
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      // return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Receive Number' />,
    id: 'receive_number',
    Cell: (props) => {
      return <PurchaseOrderReceiveNumberCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='PO Number' />,
    id: 'po_number',
    Cell: (props) => {
      return <PurchaseOrderPoNumberCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Outlet' />,
    id: 'outlet',
    Cell: (props) => {
      return <PurchaseOrderOutletCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Supplier' />,
    id: 'supplier',
    Cell: (props) => {
      return <PurchaseOrderSupplierCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='PIC' />,
    id: 'pic',
    Cell: (props) => {
      return <PurchaseOrderPicCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Date' />,
    id: 'date',
    Cell: (props) => {
      return <PurchaseOrderDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Grand Total' />,
    id: 'grandtotal',
    Cell: (props) => {
      return <PurchaseOrderGrandTotalCell po={props.data[props.row.index]} />
    },
  },
  // {
  //   Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Invoice' />,
  //   id: 'invoice',
  //   Cell: ({ ...props }) => <PurchaseOrderInvoiceStatusCell two_steps={props.data[props.row.index]?.invoice} />,
  // },
  // {
  //   Header: (props) => <PurchaseOrderCustomHeader tableProps={props} title='Status' />,
  //   id: 'status',
  //   Cell: (props) => {
  //     return <PurchaseOrderStatusCell po={props.data[props.row.index]} />
  //   },
  // },
  {
    Header: (props) => (
      <PurchaseOrderCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <PurchaseOrderActionsCell id={props.data[props.row.index].guid} />,
  },
]

export {purchaseOrderColumns}
