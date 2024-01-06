import { Column } from 'react-table'
import { StoreRequestTransfer } from '../../../core/_models'
import { StoreRequestReceiveDateCell } from './StoreRequestReceiveDateCell'
import { StoreRequestTransferActionsCell } from './StoreRequestTransferActionCell'
import { StoreRequestTransferCustomHeader } from './StoreRequestTransferCustomHeader'
import { StoreRequestTransferDateCell } from './StoreRequestTransferDateCell'
import { StoreRequestTransferNumberCell } from './StoreRequestTransferNumberCell'
import { StoreRequestTransferOutletRequestCell } from './StoreRequestTransferOutletRequestCell'
import { StoreRequestTransferStatusCell } from './StoreRequestTransferStatusCell'
import { StoreRequestRequestDateCell } from './StoreRequestRequestDateCell'

const storeRequestTransferColumns: ReadonlyArray<Column<StoreRequestTransfer>> = [
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='Store Request Number' />
    ),
    id: 'store_request_number',
    Cell: (props) => {
      return <StoreRequestTransferNumberCell data={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='Outlet Request' />
    ),
    id: 'outlet_request',
    Cell: (props) => {
      return <StoreRequestTransferOutletRequestCell data={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='Request Date' />,
    id: 'request_date',
    Cell: (props) => {
      return <StoreRequestRequestDateCell data={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='Transfer Date' />
    ),
    id: 'transfer_date',
    Cell: (props) => {
      return <StoreRequestTransferDateCell data={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='Receive Date' />,
    id: 'receive_date',
    Cell: (props) => {
      return <StoreRequestReceiveDateCell data={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='Status' />,
    id: 'status',
    Cell: (props) => {
      return <StoreRequestTransferStatusCell data={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <StoreRequestTransferActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_store_request}
      />
    ),
  },
]

export { storeRequestTransferColumns }

